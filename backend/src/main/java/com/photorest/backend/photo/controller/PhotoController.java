package com.photorest.backend.photo.controller;

import com.photorest.backend.global.security.CurrentUserService;
import com.photorest.backend.photo.domain.Photo;
import com.photorest.backend.photo.dto.response.PhotoResponse;
import com.photorest.backend.photo.service.PhotoService;
import com.photorest.backend.photo.storage.LocalPhotoStorage;
import com.photorest.backend.user.domain.User;
import java.nio.file.Path;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
public class PhotoController {

    private final CurrentUserService currentUserService;
    private final PhotoService photoService;
    private final LocalPhotoStorage localPhotoStorage;

    public PhotoController(
            CurrentUserService currentUserService,
            PhotoService photoService,
            LocalPhotoStorage localPhotoStorage
    ) {
        this.currentUserService = currentUserService;
        this.photoService = photoService;
        this.localPhotoStorage = localPhotoStorage;
    }

    // 특정 폴더에 사진을 받는 컨트롤러 입구
    @PostMapping("/folders/{folderId}/photos")
    public ResponseEntity<List<PhotoResponse>> uploadPhotos(
            @AuthenticationPrincipal OAuth2User oAuth2User,
            @PathVariable UUID folderId,
            @RequestParam("files") List<MultipartFile> files
    ) {
        User currentUser = currentUserService.getCurrentUser(oAuth2User);
        List<PhotoResponse> response = photoService.uploadPhotos(currentUser, folderId, files).stream()
                .map(PhotoResponse::from)
                .toList();

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // 폴더 안에 있는 사진 다 보내주기
    @GetMapping("/folders/{folderId}/photos")
    public List<PhotoResponse> getPhotos(
            @AuthenticationPrincipal OAuth2User oAuth2User,
            @PathVariable UUID folderId
    ) {
        User currentUser = currentUserService.getCurrentUser(oAuth2User);
        return photoService.getPhotos(currentUser, folderId).stream()
                .map(PhotoResponse::from)
                .toList();
    }

    // 사진 ID를 받아서 실제 파일을 사용자에게 보내줌
    @GetMapping("/photos/{photoId}/file")
    public ResponseEntity<Resource> getPhotoFile(
            @AuthenticationPrincipal OAuth2User oAuth2User,
            @PathVariable UUID photoId
    ) {
        User currentUser = currentUserService.getCurrentUser(oAuth2User);
        Photo photo = photoService.getOwnedPhoto(currentUser, photoId);
        Path photoPath = localPhotoStorage.load(photo.getStorageKey());

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(photo.getContentType()))
                .body(new FileSystemResource(photoPath));
    }

    // 사진 하나 삭제 ( 내 사진인지 확인 후 삭제 )
    // ‼️추후 여러개 선택후 삭제 기능 만들기
    @DeleteMapping("/photos/{photoId}")
    public ResponseEntity<Void> deletePhoto(
            @AuthenticationPrincipal OAuth2User oAuth2User,
            @PathVariable UUID photoId
    ) {
        User currentUser = currentUserService.getCurrentUser(oAuth2User);
        photoService.deletePhoto(currentUser, photoId);

        return ResponseEntity.noContent().build();
    }
}
