import { Link } from "@tanstack/react-router";
import { getFeaturedProducts } from "~/data/products";
import { ProductCard } from "~/components/ProductCard";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Crocs Mongolia — Жинхэнэ Crocs Монголд" }] }),
  component: Home,
});

import { createFileRoute } from "@tanstack/react-router";

function Home() {
  const featured = getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-500 via-green-600 to-emerald-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🐊</div>
          <div className="absolute bottom-10 right-10 text-9xl">🐊</div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 relative">
          <div className="max-w-2xl">
            <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              🐊 Жинхэнэ Crocs Монголд
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Тав тухтай, загварлаг{" "}
              <span className="text-yellow-300">Crocs</span>-оо сонгоорой
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-green-100 leading-relaxed">
              АНУ-аас шууд импортолсон жинхэнэ Crocs загваруудыг Монголдоо
              хамгийн өрсөлдөхүйц үнээр авч, QPay-аар төлж, гэртээ
              хүргүүлээрэй.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 bg-white text-green-700 font-semibold px-8 py-3.5 rounded-full hover:bg-green-50 transition-all shadow-lg hover:shadow-xl text-lg"
              >
                Дэлгүүр үзэх
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
              <Link
                to="/delivery"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-8 py-3.5 rounded-full hover:bg-white/20 transition-all border border-white/30"
              >
                Хүргэлтийн мэдээлэл
              </Link>
            </div>
          </div>
        </div>
        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 60"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0 40C240 10 480 50 720 40 960 30 1200 50 1440 30V60H0V40z" />
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Бидний тухай
          </h2>
          <p className="mt-4 text-lg text-gray-600 leading-relaxed">
            <strong>Crocs Mongolia</strong> нь Монгол дахь жинхэнэ Crocs
            бүтээгдэхүүний итгэмжлэгдсэн импортлогч юм. Бид АНУ-аас шууд
            импортолж, хамгийн сүүлийн үеийн загваруудыг Монгол
            хэрэглэгчдэдээ хүргэж байна. Тав тух, чанар, загварыг эрхэмлэдэг
            та бүхэндээ бид итгэлтэйгээр үйлчилнэ.
          </p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Онцлох бүтээгдэхүүн
            </h2>
            <p className="mt-3 text-gray-600">
              Хамгийн эрэлттэй Crocs загварууд
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800 transition-colors"
            >
              Бүх бүтээгдэхүүн үзэх
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Яагаад биднийг сонгох вэ?
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: "✅",
              title: "Жинхэнэ бүтээгдэхүүн",
              desc: "Бүх бүтээгдэхүүн АНУ-аас шууд импортлогдсон, 100% жинхэнэ Crocs.",
            },
            {
              icon: "🚚",
              title: "Шуурхай хүргэлт",
              desc: "Улаанбаатар хотод 1-2 хоногт, орон нутагт 3-5 хоногт хүргэж өгнө.",
            },
            {
              icon: "💳",
              title: "QPay төлбөр",
              desc: "QPay-аар түргэн шуурхай, аюулгүй төлбөр төлөх боломжтой.",
            },
            {
              icon: "🔄",
              title: "Хялбар буцаалт",
              desc: "Бүтээгдэхүүн тохирохгүй тохиолдолд 7 хоногийн дотор буцаах боломжтой.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 text-lg">
                {item.title}
              </h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-green-600 text-white">
        <div className="max-w-3xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Crocs-оо яг одоо захиалаарай!
          </h2>
          <p className="mt-4 text-lg text-green-100">
            Өөрийн дуртай загвараа сонгож, хэмжээгээ тааруулаад гэртээ
            хүргүүлээрэй.
          </p>
          <Link
            to="/products"
            className="mt-8 inline-flex items-center gap-2 bg-white text-green-700 font-bold px-10 py-4 rounded-full hover:bg-green-50 transition-all shadow-lg text-lg"
          >
            Дэлгүүр үзэх
          </Link>
        </div>
      </section>
    </div>
  );
}
