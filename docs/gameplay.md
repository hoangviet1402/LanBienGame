# Gameplay và kinh tế của Bếp Bên Vịnh

[Trang chính](../README.md) · [Lobby và art](lobby-art.md) · [Tính năng tiếp theo](lo-trinh.md)

Đây là thông số của [bản thử hiện tại](../prototype/game.js). Các giá trị dùng để chơi thử và điều chỉnh sau khi quan sát người chơi.

## Vòng chơi

**Xem đơn tại bến → chọn vùng → lặn bắt nguyên liệu → lên bờ → nấu và bán món → nâng cấp.**

Khởi đầu có 40 xu, 1 chìa khóa, bình khí 45 giây, túi 6 chỗ và một đơn tôm nướng. Mỗi vùng nhớ đơn riêng. Chọn một công thức còn thiếu nguyên liệu để lặn thẳng tại vùng tương ứng khi vùng đã mở. Việc đi tìm nguyên liệu cho công thức khác không thay thế đơn khách đang gọi.

## Chuyến lặn

Khí đầy lúc xuất phát. Mỗi lần bắt thành công dùng 1 chỗ trong túi. Khi túi đầy vẫn được mở rương. Nút **Lên bờ** kết thúc sớm. Hết khí tự động về bến, giữ nguyên liệu đã bắt và XP đã kiếm, bỏ lượt kéo còn dang dở. Kho trên bờ không giới hạn. Hãy về bến trước khi đóng hoặc tải lại trang để giữ thành quả chuyến hiện tại.

| Loại | Cách bắt | XP | Thời gian xuất hiện lại sau khi bắt |
| --- | --- | ---: | --- |
| Thường | Chạm vào sinh vật để bơi tới | 3 | 3,4 giây |
| Cỡ lớn | Kéo trúng 2 lần | 8 | 7 giây |
| Boss | Kéo trúng 3 lần | 15 | Chuyến tiếp theo |

### Thử thách kéo cá

- Chạm **Kéo** khi vạch trắng nằm trong dải xanh có sọc. Có thể dùng phím cách trên máy tính. Mỗi lần trúng, dải xanh đổi vị trí.
- Dải xanh ban đầu rộng 32% thanh với cá lớn, 24% với boss. Mỗi bậc lao săn cộng 3 điểm phần trăm. Vạch di chuyển nhanh hơn ở vùng sâu.
- Trượt 3 lần hoặc thả cá thì con đó rời đi 3 giây. Có thể thử lại khi còn khí và chỗ trống.
- Hướng dẫn lần đầu tạm dừng khí tới khi bấm bắt đầu. Khi đang kéo, khí vẫn giảm. Hộp xác nhận mở rương, nút tạm dừng và chuyển trang sang nền sẽ dừng đồng hồ.

### Rương và chìa

Mỗi chuyến có 1 rương. Chạm rương rồi xác nhận dùng 1 chìa để nhận xu theo vùng. Rương không chiếm chỗ trong túi. Cứ bán đủ 3 suất bất kỳ sẽ nhận thêm 1 chìa. Chạm biểu tượng chìa trên bến để xem còn thiếu bao nhiêu suất.

## Kỹ năng và bản đồ

XP cộng dồn lúc lên bờ. Mốc XP của cấp 1 đến 10 lần lượt là **0, 12, 32, 60, 96, 145, 210, 295, 400, 530**. Từ Bản đồ có thể quay lại vùng cũ.

| Vùng | Mở ở cấp | XP tối thiểu | Loài thường | Cỡ lớn | Boss | Rương |
| --- | ---: | ---: | --- | --- | --- | ---: |
| Vịnh San Hô | 1 | 0 | Tôm, cá hồng | Cá ngừ | Mú lửa | 40 xu |
| Hang Ánh Trăng | 3 | 32 | Mực tím, cá đuôi vàng | Cá cờ | Lồng đèn | 65 xu |
| Vực Ngọc Trai | 5 | 96 | Cua, sò ngọc | Tôm hùm | Mú băng | 90 xu |

Một lượt bắt 4 con thường, 1 cá lớn và 1 boss dùng đủ 6 chỗ, cho 35 XP và mở Hang Ánh Trăng ngay lần đầu. Nếu chỉ bắt loài thường, 11 lần bắt qua nhiều chuyến cho 33 XP.

## Quán và công thức

Khách đặt đúng một món tại vùng đang chọn. Phục vụ đúng đơn nhận thêm 20 xu và chuyển sang đơn kế tiếp. Món khác đủ nguyên liệu vẫn bán được cho khách vãng lai. Khi bán, trừ 1 đơn vị cho mỗi loại nguyên liệu liệt kê. Giá trong bảng là giá gốc.

| Món | Nguyên liệu | Giá (xu) | Vùng |
| --- | --- | ---: | --- |
| Tôm nướng | Tôm | 60 | Vịnh San Hô |
| Cá nướng lá chuối | Cá hồng | 65 | Vịnh San Hô |
| Sashimi cá ngừ | Cá ngừ | 140 | Vịnh San Hô |
| Lẩu mú lửa | Mú lửa + tôm | 260 | Vịnh San Hô |
| Mực chiên giòn | Mực tím | 85 | Hang Ánh Trăng |
| Cơm cá áp chảo | Cá đuôi vàng | 90 | Hang Ánh Trăng |
| Cá cờ xiên nướng | Cá cờ | 200 | Hang Ánh Trăng |
| Bún biển đêm | Lồng đèn + mực tím | 365 | Hang Ánh Trăng |
| Càng cua hấp | Cua | 125 | Vực Ngọc Trai |
| Sò nướng mỡ hành | Sò ngọc | 135 | Vực Ngọc Trai |
| Tôm hùm bơ tỏi | Tôm hùm | 290 | Vực Ngọc Trai |
| Thuyền ngọc trai | Mú băng + cua | 530 | Vực Ngọc Trai |

### Thu nhập và nâng cấp

**Xu mỗi suất = làm tròn [giá gốc × (1 + thưởng bếp + thưởng tay nghề)] + thưởng đúng đơn.**

Tay nghề tính riêng cho từng món. Sau 3 suất đã bán, suất thứ 4 trở đi cộng 10% giá gốc. Sau 6 suất, suất thứ 7 trở đi cộng 20% giá gốc. Bếp than áp dụng cho mọi món. Ví dụ, tôm nướng đúng đơn khi bếp cấp 2 và đã bán 3 suất cho 60 × 1,2 + 20 = 92 xu.

| Hạng mục | Cấp 1 | Mỗi bậc | Cấp 5 | Giá lên cấp 2 / 3 / 4 / 5 (xu) |
| --- | --- | --- | --- | --- |
| Bình khí | 45 giây | +15 giây | 105 giây | 75 / 175 / 340 / 540 |
| Túi lưới | 6 chỗ | +2 chỗ | 14 chỗ | 90 / 220 / 380 / 600 |
| Lao săn | Chưa cộng | +3 điểm % | +12 điểm % | 120 / 260 / 420 / 640 |
| Bếp than | 0% | +10% | +40% | 150 / 310 / 500 / 800 |

Bán tôm nướng đầu tiên rồi nâng bình khí còn **40 + 80 − 75 = 45 xu** nếu chưa mở rương hay nhận thưởng. Nếu thường đầy túi khi còn nhiều khí, ưu tiên túi lưới.

### Nhiệm vụ tại chân dung thợ lặn

| Thứ tự | Mục tiêu | Thưởng (xu) |
| ---: | --- | ---: |
| 1 | Phục vụ khách đầu tiên | 30 |
| 2 | Mở 1 rương | 50 |
| 3 | Bắt 1 boss bất kỳ | 100 |
| 4 | Nấu 6 món khác nhau | 160 |
| 5 | Chinh phục cả 3 boss | 300 |
| 6 | Nấu đủ 12 món | 500 |

Nhận thưởng theo thứ tự. Thành tích được tính cả khi người chơi đạt mục tiêu trước lúc nhận nhiệm vụ. Sổ thợ lặn lưu số chuyến, số lần bắt, rương, suất bán, boss và món đã hoàn thành.
