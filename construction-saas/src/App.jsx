function App() {
  return (
    <>
      {/* Header */}
      <header>
        <div className="container">
          <nav>
            <a href="#" className="logo">🏗️ СтройКонтроль</a>
            <ul className="nav-links">
              <li><a href="#features">Возможности</a></li>
              <li><a href="#how-it-works">Как работает</a></li>
              <li><a href="#pricing">Тарифы</a></li>
              <li><a href="#testimonials">Отзывы</a></li>
            </ul>
            <a href="#contact" className="cta-button">Попробовать бесплатно</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Учёт и отчётность для строительных подрядчиков</h1>
            <p>Помогаем настраивать учёт, контролировать сметы и готовить отчёты для банков и грантовых программ. Избегайте перерасхода и проходите проверки без лишней беготни.</p>
            <div className="hero-buttons">
              <a href="#contact" className="cta-button">Начать бесплатно</a>
              <a href="#how-it-works" className="secondary-button">Узнать больше</a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">Что вы получаете</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Прозрачный учёт в цифрах</h3>
              <p>Все финансовые показатели в одном месте. Контролируйте доходы, расходы и прибыль в реальном времени с наглядными дашбордами.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Контроль смет</h3>
              <p>Сравнивайте плановые и фактические затраты по каждому проекту. Система автоматически подсветит отклонения и предупредит о перерасходе.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📋</div>
              <h3>Отчёты для банков</h3>
              <p>Готовые шаблоны отчётности по требованиям банков. Формируйте документы в несколько кликов без ошибок и задержек.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Грантовая отчётность</h3>
              <p>Соответствуйте требованиям грантовых программ. Автоматическая подготовка документов и проверка на соответствие критериям.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Экспертная поддержка</h3>
              <p>Наши специалисты подскажут, как оптимизировать процессы, избежать типичных ошибок и пройти проверки без проблем.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Безопасность данных</h3>
              <p>Ваши данные защищены современным шифрованием. Регулярные резервные копии и разграничение доступа для сотрудников.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2 className="section-title">Как это работает</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Регистрация</h3>
              <p>Создайте аккаунт за 2 минуты. Никаких сложных настроек — система готова к работе сразу.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Импорт данных</h3>
              <p>Загрузите существующие сметы и документы или начните с нуля. Мы поможем с миграцией.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Настройка учёта</h3>
              <p>Наши эксперты помогут настроить систему под ваши задачи и требования отчётности.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Работа и контроль</h3>
              <p>Ведите учёт, отслеживайте отклонения и формируйте отчёты в несколько кликов.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pricing">
        <div className="container">
          <h2 className="section-title">Тарифные планы</h2>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Старт</h3>
              <div className="price">9 900 ₽<span>/мес</span></div>
              <ul className="pricing-features">
                <li>До 3 проектов</li>
                <li>Базовый учёт расходов</li>
                <li>Шаблоны отчётов</li>
                <li>Email-поддержка</li>
                <li>Доступ для 2 пользователей</li>
              </ul>
              <a href="#contact" className="cta-button">Выбрать тариф</a>
            </div>
            <div className="pricing-card popular">
              <div className="popular-badge">Популярный</div>
              <h3>Бизнес</h3>
              <div className="price">24 900 ₽<span>/мес</span></div>
              <ul className="pricing-features">
                <li>До 10 проектов</li>
                <li>Полный контроль смет</li>
                <li>Отчёты для банков</li>
                <li>Грантовая отчётность</li>
                <li>Приоритетная поддержка</li>
                <li>Доступ для 5 пользователей</li>
                <li>Консультация эксперта</li>
              </ul>
              <a href="#contact" className="cta-button">Выбрать тариф</a>
            </div>
            <div className="pricing-card">
              <h3>Корпорация</h3>
              <div className="price">49 900 ₽<span>/мес</span></div>
              <ul className="pricing-features">
                <li>Безлимитные проекты</li>
                <li>Расширенная аналитика</li>
                <li>Индивидуальные отчёты</li>
                <li>API-интеграции</li>
                <li>Персональный менеджер</li>
                <li>Безлимитные пользователи</li>
                <li>Обучение команды</li>
              </ul>
              <a href="#contact" className="cta-button">Выбрать тариф</a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <h2 className="section-title">Что говорят клиенты</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <p className="testimonial-text">«Благодаря СтройКонтроль мы сократили время подготовки отчётов для банка с 3 дней до 2 часов. Система сама проверяет все данные и формирует документы по требуемым шаблонам.»</p>
              <p className="testimonial-author">Алексей Петров</p>
              <p className="testimonial-role">Гендиректор СК "СтройМастер"</p>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">«Наконец-то я вижу реальную картину по всем проектам. Раньше теряли до 15% бюджета на незаметных перерасходах. Теперь система сразу сигнализирует о любых отклонениях.»</p>
              <p className="testimonial-author">Марина Соколова</p>
              <p className="testimonial-role">Финансовый директор ГК "Монолит"</p>
            </div>
            <div className="testimonial-card">
              <p className="testimonial-text">«Прошли проверку по грантовой программе без единого замечания. Специалисты СтройКонтроль помогли подготовить все документы и объяснили нюансы отчётности.»</p>
              <p className="testimonial-author">Дмитрий Волков</p>
              <p className="testimonial-role">Руководитель строительной компании</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="cta-section">
        <div className="container">
          <h2>Готовы навести порядок в учёте?</h2>
          <p>Попробуйте бесплатно в течение 14 дней. Без обязательств и скрытых платежей.</p>
          <a href="mailto:info@stroycontrol.ru" className="cta-button" style={{background: 'white', color: '#667eea'}}>Записаться на демонстрацию</a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>СтройКонтроль</h4>
              <p style={{color: '#cbd5e0', lineHeight: 1.7}}>Помогаем строительным подрядчикам настраивать учёт и проходить проверки без проблем.</p>
            </div>
            <div className="footer-section">
              <h4>Продукт</h4>
              <ul>
                <li><a href="#features">Возможности</a></li>
                <li><a href="#pricing">Тарифы</a></li>
                <li><a href="#">Интеграции</a></li>
                <li><a href="#">Обновления</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Компания</h4>
              <ul>
                <li><a href="#">О нас</a></li>
                <li><a href="#">Блог</a></li>
                <li><a href="#">Карьера</a></li>
                <li><a href="#contact">Контакты</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Поддержка</h4>
              <ul>
                <li><a href="#">База знаний</a></li>
                <li><a href="#">Документация</a></li>
                <li><a href="#">Вебинары</a></li>
                <li><a href="mailto:support@stroycontrol.ru">support@stroycontrol.ru</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 СтройКонтроль. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
