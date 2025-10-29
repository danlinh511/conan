export default function Hygiene() {
  const hygieneTips = [
    {
      title: "Chải Lông",
      details: [
        "Chải lông 2-3 lần mỗi tuần cho mèo lông ngắn",
        "Chải lông hàng ngày cho mèo lông dài",
        "Giúp giảm rụng lông và ngăn ngừa búi lông",
      ],
    },
    {
      title: "Tắm Rửa",
      details: [
        "Mèo thường tự vệ sinh, hiếm khi cần tắm",
        "Tắm 1-2 lần mỗi tháng nếu cần thiết",
        "Sử dụng nước ấm và sản phẩm chuyên dụng cho mèo",
      ],
    },
    {
      title: "Vệ Sinh Tai",
      details: ["Kiểm tra tai hàng tuần", "Lau tai bằng khăn ẩm nếu cần", "Liên hệ bác sĩ nếu thấy mủ hoặc mùi lạ"],
    },
    {
      title: "Cắt Móng",
      details: [
        "Cắt móng 2-4 tuần một lần",
        "Sử dụng kéo cắt móng chuyên dụng",
        "Cắt phần trắng của móng, tránh phần hồng",
      ],
    },
    {
      title: "Vệ Sinh Mắt",
      details: [
        "Lau mắt bằng khăn ẩm nếu có chất tiết",
        "Kiểm tra dấu hiệu nhiễm trùng",
        "Liên hệ bác sĩ nếu mắt sưng hoặc chảy nước",
      ],
    },
    {
      title: "Hộp Cát Vệ Sinh",
      details: [
        "Vệ sinh hộp cát hàng ngày",
        "Thay cát hoàn toàn 1-2 lần mỗi tuần",
        "Sử dụng cát không bụi để bảo vệ sức khỏe",
      ],
    },
  ]

  return (
    <section id="hygiene" className="py-16 md:py-24 bg-primary/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Vệ Sinh & Chăm Sóc Cá Nhân</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hygieneTips.map((section, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-sm border border-primary/10 hover:shadow-md hover:border-primary/30 transition-all"
            >
              <h3 className="text-xl font-semibold text-primary mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="text-sm text-foreground/70 flex gap-2">
                    <span className="text-primary">✓</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
