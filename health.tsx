export default function Health() {
  const healthTips = [
    {
      icon: "💉",
      title: "Tiêm Chủng",
      description: "Mèo con cần tiêm chủng từ 6-16 tuần tuổi. Mèo trưởng thành cần tiêm nhắc lại hàng năm.",
    },
    {
      icon: "🦷",
      title: "Chăm Sóc Răng",
      description: "Chải răng cho mèo 2-3 lần mỗi tuần. Kiểm tra định kỳ với bác sĩ thú y.",
    },
    {
      icon: "🐛",
      title: "Phòng Chống Ký Sinh Trùng",
      description: "Sử dụng thuốc phòng chống bọ chét, giun và ký sinh trùng theo hướng dẫn của bác sĩ.",
    },
    {
      icon: "⚖️",
      title: "Kiểm Soát Cân Nặng",
      description: "Mèo béo phì dễ mắc bệnh. Duy trì cân nặng lành mạnh thông qua chế độ ăn và vận động.",
    },
    {
      icon: "👀",
      title: "Kiểm Tra Sức Khỏe",
      description: "Đưa mèo đi khám bác sĩ thú y ít nhất 1 lần mỗi năm, hoặc 2 lần nếu mèo già.",
    },
    {
      icon: "🏥",
      title: "Dấu Hiệu Bệnh Tật",
      description: "Chú ý đến thay đổi hành vi, ăn uống, hoặc vệ sinh. Liên hệ bác sĩ nếu có bất thường.",
    },
  ]

  return (
    <section id="health" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Sức Khỏe & Chăm Sóc Y Tế</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {healthTips.map((tip, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-sm border border-primary/10 hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div className="text-4xl mb-4">{tip.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{tip.title}</h3>
              <p className="text-foreground/70">{tip.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
