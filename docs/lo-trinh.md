# Lộ trình tính năng

[Trang chính](../README.md) · [Gameplay hiện có](gameplay.md) · [Lobby và art](lobby-art.md)

Các hạng mục dưới đây là **đề xuất chưa triển khai**. Thứ tự và số liệu dùng làm giả thuyết khi chơi thử. Ưu tiên cho phần nhà hàng có thử thách riêng, sau đó mới tăng số mục tiêu dài hạn.

## 1. Quán ăn riêng và giờ cao điểm

Mở sau khi bán 5 suất. Chạm quán để chọn bán nhanh như hiện tại hoặc vào một ca phục vụ trên màn hình dọc.

- **Trước ca.** Chọn tối đa 3 món từ kho. Hiện số suất làm được của mỗi món. Cho bắt đầu với một món nếu nguyên liệu ít. Nếu hai món cần cùng loại hải sản, tính lại số suất sau từng lần bán.
- **Trong ca.** Ca dài 60 giây, hàng đợi tối đa 3 khách. Khách bước vào, hiện bong bóng món và chờ 15 giây. Chạm đĩa phù hợp ở quầy bên dưới để giao cho khách. Đúng 3 lượt liên tiếp được 15 xu. Sai món hoặc khách bỏ đi làm đứt chuỗi.
- **Cuối ca.** Thống kê số suất, khách đã phục vụ, khách bỏ đi, tiền món và thưởng. Gợi ý lặn tìm loại hải sản bán chạy. Chỉ tiêu hao nguyên liệu ở thời điểm giao đúng món.
- **Nghiệm thu.** Không thể bán hai lần cùng một suất, kho không âm. Hết giờ vẫn còn nguyên liệu chưa dùng. Tạm dừng khi ứng dụng chuyển nền. Có lối quay lại bến và bán nhanh.

## 2. Khách quen, khách VIP và món tủ

Một ngư dân trở lại sau mỗi 3 chuyến lặn. Chuỗi đơn gồm cá nướng lá chuối, sashimi cá ngừ và lẩu mú lửa. Dùng bong bóng hiện có để ghim đơn. Hoàn thành chuỗi mở biển hiệu gỗ và một trang nhật ký về làng chài.

Khách VIP có thể yêu cầu món hiếm hoặc món đã đạt mốc tay nghề. Gợi ý một đầu bếp ghé thăm sau khi người chơi thắng boss vùng đầu. Phần thưởng phù hợp là nội thất, món đặc trưng hoặc đoạn truyện ngắn.

**Nghiệm thu.** Chỉ giao món đã mở, giữ tiến độ khi đổi vùng, không ép hoàn thành theo giờ thực. Mỗi phần thưởng duy nhất chỉ cấp một lần.

## 3. Lặn đêm và thủy triều

Mở ở cấp 5. Sau 2 chuyến thường, cho phép chọn một chuyến đêm 40 giây. Đèn soi quanh thợ lặn. Tia sáng trên vỏ sò gợi ý vị trí. Thu đủ 3 mảnh qua nhiều chuyến để mở món mới.

**Nghiệm thu.** Chọn bỏ qua vẫn lặn thường được. Số mảnh lưu trong kho. Thanh khí, tên mục tiêu và vùng kéo cá vẫn đọc được trong bóng tối. Cần thử riêng thời lượng cố định này với người đã nâng bình khí.

## 4. Bể nuôi sau bếp

Thả 2 con cùng loài thường để tạo đàn. Khởi đầu có 1 ô nuôi. Sau mỗi 3 chuyến lặn nhận 1 nguyên liệu, chứa tối đa 2 nguyên liệu chờ thu. Chạm bể để thu về kho.

**Nghiệm thu.** Xác nhận trước khi trừ giống, không nhận cá lớn hoặc boss. Không tính trùng một chuyến sau khi tải lại. Dừng sản xuất khi đầy và hiển thị số chuyến còn lại.

## 5. Mở rộng nhà hàng

| Hạng mục | Cách chơi đề xuất | Điểm kiểm tra |
| --- | --- | --- |
| Mở sàn và thêm bàn | Dùng xu mua từng khu vực, xem trước chỗ ngồi mới | Bàn mới không che đơn hoặc nút phục vụ |
| Thuê nhân viên | Phân công phục vụ, phụ bếp hoặc thu ngân. Mỗi vai trò xử lý một việc | Khách không nhận hai đĩa từ người chơi và nhân viên |
| Trang trí | Thay biển hiệu, đèn lồng, bàn ghế và trưng bày chiến tích boss | Xem thử trước khi mua và lưu phương án đã chọn |
| Sao quán | Kết hợp số món đã bán, số món khác nhau và chất lượng ca phục vụ | Hiện điều kiện sao kế tiếp cùng phần thưởng mở khóa |

Chỉ cân bằng giá thuê, chi phí mở rộng và số bàn sau khi đo thu nhập thực tế của ca đầu. Giữ lối chơi quán nhỏ cho người muốn tập trung vào lặn biển.

<a id="kiem-thu"></a>
## Kiểm thử bản hiện tại

**Mục tiêu thử với người mới.** Mời 5 người chưa chơi thử trên điện thoại, không hướng dẫn trước. Mục tiêu đề xuất là ít nhất 4 người bắt được tôm, lên bờ và bán món trong 90 giây. Ghi lại lần chạm sai đầu tiên và số người tự tìm được nút nâng bình khí. Đây là tiêu chí đề xuất, chưa phải kết quả khảo sát.

| Tình huống | Kết quả mong đợi |
| --- | --- |
| Mở lần đầu trên 320 × 568, 390 × 844 và 430 × 932 | Đọc được đơn và nút chính, chạm được rương, đủ năm mục điều hướng |
| Bắt tôm, lên bờ, nấu đúng đơn, mua bình khí | Có 45 xu và 60 giây lặn khi chưa nhận thưởng nhiệm vụ hoặc mở rương |
| Kéo cá lớn 2 lần, boss 3 lần đều trúng | Tăng lần lượt 8 và 15 XP. Mỗi con chiếm 1 chỗ |
| Trượt 3 lần, thả cá hoặc hết khí khi kéo | Không cộng con chưa bắt. Nếu hết khí, giữ các con đã bắt và lên bờ |
| Mở rương khi có chìa, rồi thử lại khi hết chìa | Chỉ trừ 1 chìa sau xác nhận, cộng đúng xu. Thiếu chìa có hướng dẫn |
| Lên bờ với 31 rồi 32 XP, 95 rồi 96 XP tích lũy | Chỉ mở vùng mới ở 32 và 96 XP, mỗi lần thêm 4 công thức |
| Bán món vãng lai rồi quay lại quán | Đơn đang ghim không mất, kho giảm đúng nguyên liệu đã dùng |
| Bán đủ 3 suất và nấu một món đủ 6 lần | Nhận chìa theo tổng số suất, tay nghề tăng theo từng món |
| Tải lại ở bến bằng cùng trình duyệt và địa chỉ | Còn tiến độ, trang bị, công thức và xu nếu trình duyệt cho phép lưu |
