package com.photorest.backend.photo.service;

import com.photorest.backend.folder.domain.Folder;
import com.photorest.backend.folder.service.FolderService;
import com.photorest.backend.photo.domain.Photo;
import com.photorest.backend.photo.repository.PhotoRepository;
import com.photorest.backend.photo.storage.LocalPhotoStorage;
import com.photorest.backend.user.domain.User;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PhotoService {

    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif"
    );

    private final FolderService folderService;
    private final PhotoRepository photoRepository;
    private final LocalPhotoStorage localPhotoStorage;// ‼️추후 실제 서버로 교체

    public PhotoService(
            FolderService folderService,
            PhotoRepository photoRepository,
            LocalPhotoStorage localPhotoStorage
    ) {
        this.folderService = folderService;
        this.photoRepository = photoRepository;
        this.localPhotoStorage = localPhotoStorage; // ‼️추후 실제 서버로 교체
    }

    // ‼️ 사진 업로드 전체 (사용자 -> 웹 ) ( 반복문 돌면서 하나씩 확인하며 업로드, 추후 속도 계선 필요 )
    @Transactional
    public List<Photo> uploadPhotos(User user, UUID folderId, List<MultipartFile> files) {
        if (files == null || files.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "업로드할 사진을 선택해 주세요.");
        }

        Folder folder = folderService.getOwnedFolder(user, folderId);
        List<String> storedKeys = new ArrayList<>();

        try {
            List<Photo> photos = new ArrayList<>();
            for (MultipartFile file : files) {
                validateImage(file);

                String storageKey = localPhotoStorage.store(folder.getId(), file);
                storedKeys.add(storageKey);
                photos.add(new Photo(
                        folder,
                        storageKey,
                        originalFilename(file),
                        file.getContentType(),
                        file.getSize()
                ));
            }

            return photoRepository.saveAll(photos);
        } catch (RuntimeException exception) {
            storedKeys.forEach(localPhotoStorage::delete);
            throw exception;
        }
    }

    /** 로그인한 사용자가 소유한 폴더의 사진을 최신 업로드 순으로 조회합니다. */
    @Transactional(readOnly = true)
    public List<Photo> getPhotos(User user, UUID folderId) {
        folderService.getOwnedFolder(user, folderId);
        return photoRepository.findAllByFolderIdOrderByUploadedAtDesc(folderId);
    }

    // 사진 정보를 가져옴 ( 로그인 됐을 시 ) + ( DB  저장 위치 등 )
    // 폴더에서 사진 ID를 기반으로 실제 이미지 파일을 받아옴 ( 보안 용이 )
    @Transactional(readOnly = true)
    public Photo getOwnedPhoto(User user, UUID photoId) {
        return photoRepository.findByIdAndFolderUserId(photoId, user.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "사진을 찾을 수 없습니다."
                ));
    }

    // DB와 로컬에서 파일 삭제
    // ‼️추후 배포시 코드 개선 필요
    // ‼️추후 포토 테이블에 deleted_at을 만들고 비활도 변경해서 휴지통 & 복원 구현
    @Transactional
    public void deletePhoto(User user, UUID photoId) {
        Photo photo = getOwnedPhoto(user, photoId);
        String storageKey = photo.getStorageKey();

        photoRepository.delete(photo);
        photoRepository.flush();
        localPhotoStorage.delete(storageKey);
    }

    // 업로드 가능한 이미지 인지 검사 ( 없음 | 0 Byte | 형식 )
    private void validateImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "비어 있는 파일은 업로드할 수 없습니다.");
        }
        if (!ALLOWED_CONTENT_TYPES.contains(file.getContentType())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "JPG, PNG, WEBP, GIF 파일만 업로드할 수 있습니다."
            );
        }
    }

    // 파일명을 DB에 안전하게 저장할 값으로 관리 ( 파일 명 넣기 등 )
    private String originalFilename(MultipartFile file) {
        String filename = file.getOriginalFilename();
        if (filename == null || filename.isBlank()) {
            return "unnamed-image";
        }
        return filename.length() <= 255 ? filename : filename.substring(0, 255);
    }
}

