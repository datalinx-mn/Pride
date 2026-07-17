import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/delivery")({
  head: () => ({ meta: [{ title: "Хүргэлт — Crocs Mongolia" }] }),
  component: Delivery,
});

function Delivery() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="text-center mb-12">
        <span className="text-5xl">🚚</span>
        <h1 className="mt-4 text-3xl sm:text-4xl font-bold text-gray-900">
          Хүргэлтийн мэдээлэл
        </h1>
        <p className="mt-3 text-gray-600 text-lg">
          Бид Монголын бүх аймаг, хот руу хүргэлт хийдэг.
        </p>
      </div>

      {/* Delivery Areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-green-50 rounded-2xl p-6 sm:p-8 border border-green-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🏙️</span>
            <h2 className="text-xl font-bold text-gray-900">
              Улаанбаатар хот
            </h2>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <div>
                <span className="font-medium text-gray-900">
                  Хүргэлтийн хугацаа:
                </span>
                <span className="text-gray-600"> 1-2 ажлын өдөр</span>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <div>
                <span className="font-medium text-gray-900">
                  Хүргэлтийн төлбөр:
                </span>
                <span className="text-gray-600"> 5,000 — 10,000 ₮</span>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-600 mt-0.5">✓</span>
              <div>
                <span className="font-medium text-gray-900">
                  Хүргэлтийн бүс:
                </span>
                <span className="text-gray-600"> Улаанбаатар хотын бүх дүүрэг</span>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-blue-50 rounded-2xl p-6 sm:p-8 border border-blue-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🏔️</span>
            <h2 className="text-xl font-bold text-gray-900">Орон нутаг</h2>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">✓</span>
              <div>
                <span className="font-medium text-gray-900">
                  Хүргэлтийн хугацаа:
                </span>
                <span className="text-gray-600"> 3-7 ажлын өдөр</span>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">✓</span>
              <div>
                <span className="font-medium text-gray-900">
                  Хүргэлтийн төлбөр:
                </span>
                <span className="text-gray-600"> 10,000 — 20,000 ₮</span>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 mt-0.5">✓</span>
              <div>
                <span className="font-medium text-gray-900">
                  Хүргэлтийн бүс:
                </span>
                <span className="text-gray-600">
                  {" "}
                  Бүх аймаг, сум, хот руу хүргэнэ
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* How to Receive */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Захиалга хүлээн авах
        </h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <span className="text-green-700 font-bold">1</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Захиалга өгөх</h3>
              <p className="text-gray-600 text-sm mt-1">
                Хүссэн Crocs загвараа сонгож, хэмжээгээ тааруулаад сагсандаа
                нэмнэ. Сагсаа шалгаад "Худалдан авах" товчийг дарна.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <span className="text-green-700 font-bold">2</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Төлбөр төлөх</h3>
              <p className="text-gray-600 text-sm mt-1">
                QPay-аар төлбөрөө аюулгүй, түргэн шуурхай төлнө. Төлбөр
                амжилттай хийгдсэний дараа таны захиалга баталгаажина.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <span className="text-green-700 font-bold">3</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Хүргэлт хүлээн авах</h3>
              <p className="text-gray-600 text-sm mt-1">
                Таны захиалга баталгаажсанаас хойш дээрх хугацаанд таны
                хаягаар хүргэгдэнэ. Хүргэлтийн төлөвийг бид танд мэдэгдэх
                болно.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="bg-amber-50 border border-amber-100 rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          Анхаарах зүйлс
        </h2>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            <span>
              Хүргэлтийн хугацаа нь захиалга баталгаажсанаас хойш тоологдоно.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            <span>
              Баяр ёслол, амралтын өдрүүдэд хүргэлтийн хугацаа уртасч болзошгүй.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            <span>
              Хүргэлтээр ирсэн бүтээгдэхүүнийг хүлээн авахдаа шалгаж баталгаажуулна уу.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 mt-0.5">•</span>
            <span>
              Хэмжээ тохирохгүй тохиолдолд 7 хоногийн дотор буцаах, солих
              боломжтой.
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
