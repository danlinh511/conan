export default function Nutrition() {
  const nutritionTips = [
    {
      title: "Loại Thức Ăn",
      items: [
        "Thức ăn khô (hạt): Tốt cho răng, tiện lợi",
        "Thức ăn ướt (pâté): Cung cấp nước, hấp dẫn hơn",
        "Kết hợp cả hai: Tối ưu nhất cho sức khỏe",
      ],
    },
    {
      title: "Lịch Ăn Uống",
      items: ["Mèo con: 3-4 bữa mỗi ngày", "Mèo trưởng thành: 1-2 bữa mỗi ngày", "Mèo già: 2-3 bữa nhỏ mỗi ngày"],
    },
    {
      title: "Nước Uống",
      items: ["Cung cấp nước sạch mỗi ngày", "Một số mèo thích nước chảy từ vòi", "Đặt bát nước cách xa bát ăn"],
    },
    {
      title: "Thực Phẩm Cần Tránh",
      items: [
        "Hành, tỏi: Độc hại với mèo",
        "Sô cô la: Chứa theobromine độc hại",
        "Cá thô: Thiếu taurine, cần nấu chín",
      ],
    },
  ]

  return (
    <section id="nutrition" className="py-16 md:py-24 bg-primary/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Dinh Dưỡng & Thức Ăn</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {nutritionTips.map((section, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-primary/10">
              <h3 className="text-2xl font-semibold text-primary mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex gap-3 text-foreground/80">
                    <span className="text-primary font-bold">•</span>
                    <span>{item}</span>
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
