package com.photorest.backend.photo.dto.response;

import com.photorest.backend.photo.domain.Photo;
import java.time.Instant;
import java.util.UUID;

/** 사진 업로드 결과입니다. 실제 파일 위치(storageKey)는 외부에 노출하지 않습니다. */
public record PhotoResponse(
        UUID id,
        UUID folderId,
        String originalFilename,
        String contentType,
        long fileSize,
        Instant uploadedAt
) {

    public static PhotoResponse from(Photo photo) {
        return new PhotoResponse(
                photo.getId(),
                photo.getFolder().getId(),
                photo.getOriginalFilename(),
                photo.getContentType(),
                photo.getFileSize(),
                photo.getUploadedAt()
        );
    }
}
