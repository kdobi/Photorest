package com.photorest.backend.photo.storage;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

/** 개발 환경에서 사진 파일을 로컬 디스크에 저장합니다. */
@Service
public class
LocalPhotoStorage {

    private final Path storageRoot;

    public LocalPhotoStorage(@Value("${photorest.storage.local-path}") String storagePath) {
        this.storageRoot = Paths.get(storagePath).toAbsolutePath().normalize();
    }

    // 실제 파일 저장
    public String store(UUID folderId, MultipartFile file) {
        String storageKey = "folders/" + folderId + "/" + UUID.randomUUID();
        Path target = storageRoot.resolve(storageKey).normalize();

        if (!target.startsWith(storageRoot)) {
            throw new IllegalStateException("안전하지 않은 파일 저장 경로입니다.");
        }

        // 사진 업로드시 실행되는 폴더
        try {
            Files.createDirectories(target.getParent());
            file.transferTo(target);
            return storageKey;
        } catch (IOException exception) {
            throw new IllegalStateException("사진 파일 저장에 실패했습니다.", exception);
        }
    }

    // 실제 파일 삭제 
    public void delete(String storageKey) {
        Path target = storageRoot.resolve(storageKey).normalize();
        if (!target.startsWith(storageRoot)) {
            return;
        }

        try {
            Files.deleteIfExists(target);
        } catch (IOException ignored) {
            // DB 저장 중 실패했을 때 남은 파일을 정리하는 보조 작업입니다.
        }
    }

    // 파일 위치 반환
    public Path load(String storageKey) {
        Path target = storageRoot.resolve(storageKey).normalize();
        if (!target.startsWith(storageRoot) || !Files.isRegularFile(target)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "사진 파일을 찾을 수 없습니다.");
        }

        return target;
    }
}

/*

‼️추후 배포 환경 혹은 S3환경에서 다음과 같이 개선합니다.

        → PhotoStorage
   ├─ LocalPhotoStorage
   └─ S3PhotoStorage


public interface PhotoStorage {
    String store(UUID folderId, MultipartFile file);
    Resource load(String storageKey);
    void delete(String storageKey);
}

*/
