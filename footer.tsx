export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Về Chúng Tôi</h3>
            <p className="text-primary-foreground/80">
              Cung cấp thông tin chi tiết và hữu ích về chăm sóc mèo cho những người yêu thích mèo.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Liên Kết Nhanh</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li>
                <a href="#guides" className="hover:text-primary-foreground transition-colors">
                  Hướng Dẫn
                </a>
              </li>
              <li>
                <a href="#nutrition" className="hover:text-primary-foreground transition-colors">
                  Dinh Dưỡng
                </a>
              </li>
              <li>
                <a href="#health" className="hover:text-primary-foreground transition-colors">
                  Sức Khỏe
                </a>
              </li>
              <li>
                <a href="#hygiene" className="hover:text-primary-foreground transition-colors">
                  Vệ Sinh
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Liên Hệ</h3>
            <p className="text-primary-foreground/80">
              Có câu hỏi? Hãy liên hệ với chúng tôi qua chatbot ở góc dưới bên phải.
            </p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/70">
          <p>&copy; 2025 Hướng Dẫn Chăm Sóc Mèo. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  )
}
