package com.photorest.backend.photo.storage;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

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
}
