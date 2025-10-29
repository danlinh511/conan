export default function CareGuides() {
  const guides = [
    {
      icon: "🏠",
      title: "Chuẩn Bị Nhà Ở",
      description: "Tạo một môi trường an toàn và thoải mái cho mèo của bạn với những vật dụng cần thiết",
    },
    {
      icon: "🎾",
      title: "Hoạt Động & Chơi Đùa",
      description: "Mèo cần vận động hàng ngày. Hãy chuẩn bị các đồ chơi và không gian để chúng vận động",
    },
    {
      icon: "💤",
      title: "Giấc Ngủ & Nghỉ Ngơi",
      description: "Mèo ngủ 12-16 giờ mỗi ngày. Chuẩn bị những chỗ ngủ thoải mái cho chúng",
    },
    {
      icon: "🧼",
      title: "Vệ Sinh Cá Nhân",
      description: "Mèo tự vệ sinh, nhưng bạn nên giúp chúng bằng cách chải lông thường xuyên",
    },
    {
      icon: "🚽",
      title: "Hộp Cát Vệ Sinh",
      description: "Đặt hộp cát ở nơi yên tĩnh, sạch sẽ và cách xa nơi ăn uống",
    },
    {
      icon: "❤️",
      title: "Tình Cảm & Gắn Kết",
      description: "Dành thời gian chơi đùa và vuốt ve mèo để xây dựng mối quan hệ tốt",
    },
  ]

  return (
    <section id="guides" className="py-16 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Hướng Dẫn Chăm Sóc Cơ Bản</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((guide, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 shadow-sm border border-primary/10 hover:shadow-md hover:border-primary/30 transition-all"
            >
              <div className="text-4xl mb-4">{guide.icon}</div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{guide.title}</h3>
              <p className="text-foreground/70">{guide.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
