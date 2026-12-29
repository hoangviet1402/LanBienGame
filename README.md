# Bếp Bên Vịnh · LanBienGame

Game pixel art màn hình dọc kết hợp lặn biển và quản lý quán hải sản. Khách gọi tôm nướng. Bạn có thể quay về ngay khi bắt được một con tôm, hoặc dùng số khí còn lại để tìm rương và săn cá lớn.

![Quán hải sản ven vịnh với mái ngói đỏ và biểu tượng cua](prototype/art/pier.webp)

## Bắt đầu từ đâu?

| Bạn muốn | Mở tại đây |
| --- | --- |
| Xem bản thiết kế 8 trang, bao gồm minh họa lobby ở trang 2 | [Tài liệu thiết kế game PDF](docs/Bep-Ben-Vinh-Thiet-Ke-Game.pdf) |
| Tra quy tắc bắt cá, cấp độ, công thức, giá bán, nhiệm vụ | [Gameplay và kinh tế](docs/gameplay.md) |
| Xem bố cục dọc, cách điều khiển, màu sắc và danh mục sprite | [Lobby và định hướng art](docs/lobby-art.md) |
| Xem ý tưởng mở rộng cùng điều kiện nghiệm thu | [Lộ trình tính năng](docs/lo-trinh.md) |
| Chạy phiên bản hiện tại | [Mã nguồn bản thử](prototype/) |
| Lấy hai ảnh nền và hai bảng sprite nguyên bản | [Bộ art gốc](art-source/) |

## Chơi thử trên máy

Tải repo và giải nén, sau đó mở `prototype/index.html` trong trình duyệt. Để thử với địa chỉ ổn định cho lưu tiến độ, chạy lệnh sau tại thư mục gốc nếu máy có Python 3.

```sh
python -m http.server 8000 --directory prototype
```

Mở [trang trò chơi trên máy](http://localhost:8000/) và thử ở tỷ lệ 390 × 844. Toàn bộ hình, font và mã nằm trong thư mục `prototype`. Không cần cài gói JavaScript hay đăng nhập để chạy bản này. [Bản ChatGPT riêng tư](https://bep-ben-vinh-lan-bien.kh-ng-gian-l-8376.chatgpt.site) và liên kết chơi trong PDF yêu cầu tài khoản có quyền truy cập.

1. Đọc đơn **Tôm nướng** trên quán rồi chạm **Lặn biển**.
2. Chạm một con tôm có nhãn **Cần bắt**. Chọn **Lên bờ** hoặc chờ hết khí.
3. Nấu tôm nướng để nhận 80 xu, trong đó có 20 xu thưởng đúng đơn.
4. Vào **Trang bị**, nâng bình khí từ 45 lên 60 giây. Chạm chân dung để nhận thưởng nhiệm vụ.

![Ánh sáng và rạn san hô ở vùng nước đầu tiên](prototype/art/bay.webp)

## Phạm vi bản thử

| Đã chơi được | Đang đề xuất |
| --- | --- |
| Lobby hai tầng, lặn có giới hạn thời gian, rương dùng chìa | Lặn đêm, đèn soi, thủy triều và vật phẩm sưu tầm |
| 3 vùng, 3 boss, thử thách kéo cá, 12 món | Địa hình riêng cho từng vùng, bể nuôi và loài đặc hữu |
| Đơn hàng, khách vãng lai, tay nghề và bếp | Ca phục vụ giờ cao điểm, khách quen và khách VIP |
| 4 loại nâng cấp, 6 nhiệm vụ và lưu tiến độ trên máy | Mở rộng sàn quán, thêm bàn, thuê nhân viên, nội thất và sao quán |

Đây là bản web dùng HTML, CSS và JavaScript. Quán trong lobby là một cảnh minh họa có thể chạm. Nấu và bán diễn ra qua bảng thao tác. Hai vùng sau dùng biến thể màu của nền đầu tiên. Trình duyệt lưu tiến độ theo địa chỉ trang trên thiết bị, chưa đồng bộ giữa các máy. Xem [các tình huống kiểm thử](docs/lo-trinh.md#kiem-thu).

Font Nunito đi kèm [giấy phép SIL Open Font License 1.1](prototype/art/OFL.txt).
