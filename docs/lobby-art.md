# Lobby dọc và định hướng art

[Trang chính](../README.md) · [Gameplay](gameplay.md) · [Lộ trình](lo-trinh.md)

Mục tiêu là để người chơi nhìn thấy **khách muốn gì, còn thiếu gì và chạm đâu để đi lặn** mà không phải mở hướng dẫn. Điểm tham chiếu từ *DAVE THE DIVER* là góc nhìn ngang, pixel art và ánh sáng xuyên mặt nước. Bếp Bên Vịnh dùng nhân vật, quán và hình minh họa riêng, lấy bối cảnh một quán hải sản ven biển Việt Nam.

![Minh họa lobby tỉ lệ 390 x 844 và năm vùng tương tác](lobby.png)

## Bố cục và thứ tự thao tác

Các tỷ lệ là mục tiêu bố cục. Bản web tự co giãn theo chiều cao, chiều rộng và vùng an toàn của máy.

| Phần chiều cao | Thành phần | Khi chạm |
| --- | --- | --- |
| 8% trên cùng | Chân dung, cấp và XP, xu, chìa, cài đặt | Xem nhiệm vụ, mua nâng cấp, kiểm tra cách kiếm chìa hoặc mở hướng dẫn |
| 33% | Quán trên cầu cảng, đầu bếp và thực khách | Chạm quán hoặc bong bóng để kiểm tra đơn, nguyên liệu và giá |
| 49% | Mặt biển, thợ lặn, sinh vật, rương, tên vùng, thời lượng, nút chính | Xem công thức qua sinh vật phù hợp, đổi vùng hoặc bắt đầu lặn |
| 10% dưới cùng | Quán ăn, Công thức, Kho đồ, Trang bị, Bản đồ | Truy cập 5 màn chức năng bằng ngón cái |

### Các trạng thái cần phân biệt

| Tình huống | Phản hồi |
| --- | --- |
| Thiếu nguyên liệu | Bong bóng ghi món và số lượng còn thiếu. Nút vàng hiện **Lặn biển** |
| Đủ nguyên liệu của đơn | Đổi nội dung bong bóng thành **Nấu ngay**, nút chính thành **Nấu món**. Vẫn có **Lặn tiếp** |
| Chỉ đủ nguyên liệu cho món khác | Huy hiệu trên Quán ăn đếm số loại món có thể bán cho khách |
| Đang lặn | Dành toàn màn hình cho biển. Khí, túi, chìa và tạm dừng nằm trên. Nút **Lên bờ** nằm dưới |
| Gặp cá lớn hoặc boss | Hiện tên, hình cá, số lần trúng và trượt, dải có sọc, nút **Kéo** và **Thả đi** |
| Hết khí hoặc chủ động lên bờ | Tóm tắt nguyên liệu, XP, xu từ rương và vùng vừa mở, kèm gợi ý nấu hoặc lặn tiếp |

Trên máy nhỏ, ưu tiên ẩn hình đĩa trong bong bóng trước khi thu nhỏ chữ. Dùng từ và họa tiết đi cùng màu sắc. Có tùy chọn tắt chuyển động nền trong Cài đặt. Nhãn cá cảnh trong lobby chỉ dẫn người chơi sang hành động lặn, không tiêu tốn khí khi xem.

## Ngôn ngữ hình ảnh

- **Quán.** Mái ngói đỏ, linh vật cua, đèn lồng và đảo đá vôi tạo dấu hiệu nhận diện. Đầu bếp ở giữa. Chừa khoảng bên trái phía trên quầy cho bong bóng đặt món. Khi tách cảnh thành các lớp, giữ đường chân cầu cảng trùng mặt nước.
- **Biển.** Nền chuyển từ xanh ngọc trên mặt nước xuống xanh đậm ở đáy. San hô tập trung bên rìa. Thợ lặn đeo kính vàng và khăn cam. Giữ phần nước giữa màn hình đủ thoáng cho sinh vật và nhãn.
- **Ba vùng.** Bản thử dùng chung bố cục đáy biển. Đề xuất vẽ riêng hang đá phát quang cho Hang Ánh Trăng, rãnh sâu và cụm sò phát sáng cho Vực Ngọc Trai. Giữ độ tương phản của chữ và thanh oxy khi đổi nền.
- **Quy chuẩn đề xuất.** Lưới nền 216 × 384 px, sinh vật thường 24 × 24, thợ lặn 48 × 32, boss 64 × 48. Dự kiến 4–6 khung cho bơi và 3 khung cho kéo trúng. Vùng chạm mục tiêu ít nhất 44 × 44 px. Chữ tiếng Việt tách khỏi ảnh, dùng Nunito đậm.

| Màu định hướng | Mã màu | Công dụng |
| --- | --- | --- |
| Xanh đêm | `#0B2343` | Viền và nền thông tin |
| Xanh biển | `#00A0F3` | Bầu trời và mặt nước |
| Xanh ngọc | `#73F2E4` | Phản hồi tích cực và vùng trúng |
| Vàng | `#FFCD38` | Hành động chính |
| Cam đỏ | `#FA6546` | Cảnh báo |

## Tài nguyên gốc và bản dùng trong game

Bốn ảnh PNG được tạo cho dự án. Bản web dùng [tài nguyên đóng gói](../prototype/art/) dạng WebP. Hai bảng sprite có bốn cột, đọc từ trái sang phải, từ hàng trên xuống dưới. Tiền tố và số dưới đây là tên tệp trước đuôi `.webp`.

| Nguồn PNG | Kích thước | Tệp trong game |
| --- | --- | --- |
| [Quán hải sản](../art-source/quan-hai-san.png) | 2172 × 724 | `pier` |
| [Rạn san hô](../art-source/ran-san-ho.png) | 1774 × 887 | `bay` |
| [Thợ lặn và sinh vật](../art-source/tho-lan-va-sinh-vat.png) | 1269 × 1240 | `s0` đến `s15` |
| [Món ăn và biểu tượng](../art-source/mon-an-va-bieu-tuong.png) | 1254 × 1254 | `d0` đến `d15` |

| Hàng | Bảng thợ lặn và sinh vật | Bảng món ăn và biểu tượng |
| --- | --- | --- |
| 1 | s0 thợ lặn, s1 chân dung, s2 cá hề, s3 cá bướm | d0–d3 bốn món Vịnh San Hô |
| 2 | s4 cá đuôi vàng, s5 tôm, s6 cá ngừ, s7 Mú lửa | d4–d7 bốn món Hang Ánh Trăng |
| 3 | s8 mực tím, s9 cá hồng, s10 cá cờ, s11 Lồng đèn | d8–d11 bốn món Vực Ngọc Trai |
| 4 | s12 rương, s13 sách, s14 túi, s15 bình khí | d12 quán, d13 bản đồ, d14 cua, d15 sò ngọc |

Bản thử tạm dùng biến thể màu của s5 cho tôm hùm và s7 cho Mú băng. Khi vẽ lại, nên cho tôm hùm đôi càng lớn và tạo vây băng có đường viền khác cho Mú băng để người chơi phân biệt qua hình dáng.
