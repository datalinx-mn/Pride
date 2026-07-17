import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Холбоо барих — Crocs Mongolia" }] }),
  component: Contact,
});

function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="text-center mb-12">
        <span className="text-5xl">📞</span>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
          Холбоо барих
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          Бидэнтэй холбогдож, асуулт хариулт, санал хүсэлтээ илгээгээрэй.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Methods */}
        <div className="space-y-6">
          {/* Facebook */}
          <a
            href="https://www.facebook.com/profile.php?id=61567117653578"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-blue-50 border border-blue-100 rounded-2xl p-6 hover:bg-blue-100 transition-colors group"
          >
            <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
                fill="white"
                viewBox="0 0 24 24"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Facebook хуудас</h3>
              <p className="text-sm text-gray-600 mt-0.5">
                Манай Facebook хуудсаар дамжуулан холбогдоорой. Шинэ
                бүтээгдэхүүн, урамшууллын мэдээллийг дагаж аваарай.
              </p>
              <span className="text-blue-600 text-sm font-medium mt-2 inline-block group-hover:underline">
                facebook.com/CrocsMongolia →
              </span>
            </div>
          </a>

          {/* Email */}
          <div className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-6">
            <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">И-мэйл</h3>
              <p className="text-sm text-gray-600 mt-0.5">
                Бидэнтэй и-мэйлээр холбогдох:
              </p>
              <span className="text-green-600 text-sm font-medium mt-1 inline-block">
                info@crocs.mn
              </span>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-6">
            <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Утас</h3>
              <p className="text-sm text-gray-600 mt-0.5">
                Ажлын цагаар утсаар холбогдох:
              </p>
              <span className="text-green-600 text-sm font-medium mt-1 inline-block">
                +976 9999-9999
              </span>
            </div>
          </div>
        </div>

        {/* Business Info */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Бизнесийн мэдээлэл
          </h2>

          <div className="space-y-4">
            <div>
              <span className="text-sm text-gray-500">Бизнесийн нэр</span>
              <p className="font-semibold text-gray-900 mt-0.5">
                Crocs Mongolia
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">Чиглэл</span>
              <p className="font-semibold text-gray-900 mt-0.5">
                Жинхэнэ Crocs бүтээгдэхүүний импорт, худалдаа
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">Байршил</span>
              <p className="font-semibold text-gray-900 mt-0.5">
                Улаанбаатар, Монгол
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-500">Ажлын цаг</span>
              <p className="font-semibold text-gray-900 mt-0.5">
                Даваа — Баасан: 09:00 — 18:00
              </p>
              <p className="font-semibold text-gray-900">
                Бямба: 10:00 — 16:00
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 bg-green-50 rounded-xl border border-green-100">
            <p className="text-sm text-gray-700 leading-relaxed">
              <strong className="text-green-700">Crocs Mongolia</strong> нь
              Монгол дахь жинхэнэ Crocs бүтээгдэхүүний итгэмжлэгдсэн
              импортлогч юм. Бид АНУ-аас шууд импортолж, хамгийн өрсөлдөхүйц
              үнээр хэрэглэгчдэдээ хүргэж байна. Тав тух, чанар, загварыг
              эрхэмлэдэг та бүхэндээ бид итгэлтэйгээр үйлчилнэ.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
