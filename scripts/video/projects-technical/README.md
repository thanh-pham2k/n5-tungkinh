# My Projects and Technical Experience

Video 16:9, 30 fps; sơ đồ và phụ đề dựng bằng Motion Canvas, sau đó ghép 12 câu đọc bằng FFmpeg. Các tệp WAV đã xuất nằm ở `public/media/speaking/projects-technical/`; video nằm ở `public/media/speaking/projects-technical.webm`. `src/timed.json` là kịch bản và độ dài từng tệp WAV, kèm 0,5 giây nghỉ giữa câu.

Giọng được tạo local theo profile dùng chung tại [voice-profile.json](../../../docs/ielts/speaking/voice-profile.json) bằng script [generate-speaking-audio.py](../generate-speaking-audio.py) (`mlx-community/Qwen3-TTS-12Hz-0.6B-CustomVoice-8bit`, speaker `aiden`, `language="english"`, 24 kHz mono PCM 16-bit).

Để chỉnh hình: cài dependency của thư mục này bằng `npm install --legacy-peer-deps`, chạy `npm run serve`, mở trình biên tập Motion Canvas, chọn 30 FPS và Video (FFmpeg), rồi Render. Ghép các tệp WAV theo thứ tự với 0,5 giây nghỉ sau mỗi câu và 0,7 giây ở cuối; sau đó dùng FFmpeg ghép âm thanh với video đã render. Không chạy bước này trong build ứng dụng.

Thông tin hiển thị ở runtime nằm trong catalog `ielts` của Turso. Chỉ chạy `scripts/publish-projects-presentation.mjs --apply <hostname-Turso> <URL-site>` sau khi video và toàn bộ WAV đã được triển khai lên site; script kiểm tra các asset trước khi cập nhật.
