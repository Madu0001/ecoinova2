export default function EcoInovaPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-slate-700 text-white py-6 px-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold">EcoInova</h1>
          <nav className="hidden md:flex gap-6">
            <a href="#manifesto" className="hover:text-blue-300 transition">Manifesto</a>
            <a href="#historia" className="hover:text-blue-300 transition">História</a>
            <a href="#valores" className="hover:text-blue-300 transition">Valores</a>
            <a href="#equipe" className="hover:text-blue-300 transition">Equipe</a>
          </nav>
        </div>
      </header>

      {/* Hero/Manifesto Section */}
      <section id="manifesto" className="relative text-white py-20 px-4 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80"
            alt="Painéis Solares"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-800/70"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl font-bold mb-6">Energia Limpa para Todos</h2>
          <div className="space-y-6 text-lg">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-2xl font-semibold mb-3 text-blue-300">Nossa Missão</h3>
              <p className="text-slate-100">Democratizar o acesso à energia limpa no Brasil</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-2xl font-semibold mb-3 text-blue-300">Nossa Visão</h3>
              <p className="text-slate-100">Ser líder em soluções de energia solar residencial até 2030</p>
            </div>
          </div>
        </div>
      </section>

      {/* História Section */}
      <section id="historia" className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-700 mb-8 text-center">Nossa História</h2>
          <div className="relative border-l-4 border-slate-600 pl-8 space-y-8">
            <div className="relative">
              <div className="absolute -left-10 w-6 h-6 bg-slate-600 rounded-full border-4 border-white"></div>
              <div className="bg-slate-50 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-slate-700 mb-2">2019 - O Início</h3>
                <p className="text-slate-600">
                  A EcoInova nasceu do sonho de três engenheiros apaixonados por sustentabilidade e inovação tecnológica.
                  Percebendo a dificuldade de acesso à energia solar no Brasil, decidimos criar soluções acessíveis e de alta qualidade.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-10 w-6 h-6 bg-slate-600 rounded-full border-4 border-white"></div>
              <div className="bg-slate-50 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-slate-700 mb-2">2021 - Expansão</h3>
                <p className="text-slate-600">
                  Após dois anos de desenvolvimento, lançamos nossa primeira linha de produtos para residências.
                  Mais de 500 famílias brasileiras já economizam com energia solar através das nossas soluções.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -left-10 w-6 h-6 bg-slate-600 rounded-full border-4 border-white"></div>
              <div className="bg-slate-50 p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-slate-700 mb-2">2025 - Presente</h3>
                <p className="text-slate-600">
                  Hoje, somos referência em inovação no setor de energia solar residencial,
                  com presença em 12 estados brasileiros e mais de 5.000 clientes satisfeitos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores Section */}
      <section id="valores" className="py-16 px-4 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-700 mb-12 text-center">Nossos Valores</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Sustentabilidade */}
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-700 mb-3">Sustentabilidade</h3>
              <p className="text-slate-600">Compromisso com o meio ambiente em cada solução que desenvolvemos</p>
            </div>

            {/* Inovação */}
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-700 mb-3">Inovação</h3>
              <p className="text-slate-600">Tecnologia de ponta para maximizar eficiência e economia</p>
            </div>

            {/* Transparência */}
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-700 mb-3">Transparência</h3>
              <p className="text-slate-600">Clareza total em processos, custos e benefícios para nossos clientes</p>
            </div>

            {/* Custo-benefício */}
            <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-slate-700 mb-3">Custo-benefício</h3>
              <p className="text-slate-600">Soluções acessíveis com o melhor retorno sobre investimento</p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipe Section */}
      <section id="equipe" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-700 mb-12 text-center">Nossa Equipe</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* CEO */}
            <div className="bg-slate-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
              <img
                src="https://img.freepik.com/fotos-gratis/jovem-empresario-bonito-de-fato_273609-6513.jpg?semt=ais_incoming&w=740&q=80"
                alt="Aguiar"
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-700 mb-1">Dalmo da Silva</h3>
                <p className="text-slate-600 mb-3">CEO & Fundador</p>
                <p className="text-sm text-slate-500">Engenheiro com 15 anos de experiência em energia renovável</p>
              </div>
            </div>

            {/* CTO */}
            <div className="bg-slate-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
              <img
                src="https://img.freepik.com/fotos-gratis/homem-de-negocios-feliz-vestindo-terno-cinza-de-pe-isolado-na-parede-branca_231208-9211.jpg?semt=ais_hybrid&w=740&q=80"
                alt="Aguiar"
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-700 mb-1">Aguiar Rodrigues
                </h3>
                <p className="text-slate-600 mb-3">CTO & Co-fundador</p>
                <p className="text-sm text-slate-500">Especialista em tecnologia solar e sistemas inteligentes</p>
              </div>
            </div>

            {/* COO */}
            <div className="bg-slate-50 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
              <img
                src="https://media.istockphoto.com/id/480932329/pt/foto/homem-careca-em-um-terno-e-gravata.jpg?s=612x612&w=0&k=20&c=vzPavQpuIKkjePwpGCGgdA_RY3GWNI0nMpESAVvR05I="
                alt="Carlos"
                className="w-full h-64 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-slate-700 mb-1">Carlos Birinto</h3>
                <p className="text-slate-600 mb-3">COO & Co-fundador</p>
                <p className="text-sm text-slate-500">Gestor com expertise em operações e expansão de negócios</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-700 text-white py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">EcoInova</h3>
          <p className="text-slate-300 mb-4">Democratizando o acesso à energia limpa no Brasil</p>
          <div className="flex justify-center gap-6 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition">Contato</a>
            <a href="#" className="hover:text-white transition">LinkedIn</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
          </div>
          <p className="text-slate-400 text-sm mt-6">© 2025 EcoInova. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}