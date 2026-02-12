export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더/네비게이션 */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gray-800 text-white rounded-lg p-2">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">성과상여금심의위원회</h1>
                <p className="text-sm text-gray-500">Performance Bonus Committee System</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
      <main className="container mx-auto px-6 py-12">
        {/* 환영 섹션 */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            성과상여금 안건 관리 시스템에 오신 것을 환영합니다
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            부서별 성과를 체계적으로 관리하고, 투명한 심의 절차를 제공합니다
          </p>
        </div>

        {/* 주요 기능 카드 */}
        <div className="flex justify-center mb-12">
          {/* 안건 제출 카드 */}
          <a href="/bonus-agenda" className="block group max-w-md w-full">
            <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-300 h-full">
              <div className="bg-gray-800 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <span className="text-3xl">📝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">안건 제출</h3>
              <p className="text-gray-600 mb-4">
                성과 안건을 작성하고 제출하여 심의를 요청할 수 있습니다
              </p>
              <div className="flex items-center text-gray-800 font-semibold group-hover:gap-2 transition-all">
                시작하기 <span className="ml-2">→</span>
              </div>
            </div>
          </a>
        </div>

        {/* 성과상여금 지원 지침 */}
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl">📜</span>
            <h3 className="text-2xl font-bold text-gray-800">성과상여금 지원 지침</h3>
          </div>
          
          <div className="space-y-6">
            {/* 제1조 - 목적 */}
            <div className="border-l-4 border-blue-500 pl-4 py-2 bg-blue-50 rounded-r-lg">
              <h4 className="font-bold text-gray-800 mb-2">제1조 (목적)</h4>
              <p className="text-gray-700 leading-relaxed">
                대학 경쟁력 강화를 위해 특별사업에 참여하는 위원회(이하, TFT) 등의 활동을 행·재정적으로 지원하기 위한 방안의 필요 사항을 규정함을 목적으로 한다.
              </p>
            </div>

            {/* 제2조 - 정의 */}
            <div className="border-l-4 border-green-500 pl-4 py-2 bg-green-50 rounded-r-lg">
              <h4 className="font-bold text-gray-800 mb-2">제2조 (정의)</h4>
              <p className="text-gray-700 leading-relaxed">
                특별사업이라 함은 정부의 평가에 대비한 자체평가, 정부 재정지원사업 참여를 위한 프로젝트, 기타 대학의 발전을 위해 필요 되는 각종 사업을 말함
              </p>
              <p className="text-gray-600 text-sm mt-2 italic">
                (예: 대학구조개혁평가, 기관인증평가, AAA평가, 에이스·코어·프라임사업, 특성화(CK-II)사업, 외국인학생유치사업 등)
              </p>
            </div>

            {/* 제3조 - 구성 */}
            <div className="border-l-4 border-purple-500 pl-4 py-2 bg-purple-50 rounded-r-lg">
              <h4 className="font-bold text-gray-800 mb-2">제3조 (구성)</h4>
              <p className="text-gray-700 leading-relaxed">
                TFT 구성은 전문 인력 선발, 교직원을 대상으로 한 공모 및 부서 중심의 재정지원사업 신청을 위한 팀을 말한다.
              </p>
            </div>

            {/* 제4조, 5조 */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border-l-4 border-yellow-500 pl-4 py-2 bg-yellow-50 rounded-r-lg">
                <h4 className="font-bold text-gray-800 mb-2">제4조 (활동기간)</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  행정위원회의 결의를 근거로 각 사업별로 지정된 기간 동안 활동한다.
                </p>
              </div>
              <div className="border-l-4 border-orange-500 pl-4 py-2 bg-orange-50 rounded-r-lg">
                <h4 className="font-bold text-gray-800 mb-2">제5조 (활동방법)</h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  TFT 위원은 일과 후에 일정 기간 동안에 모여서 집중적으로 활동하여 사업을 추진한다.
                </p>
              </div>
            </div>

            {/* 제6조 - 지원방안 */}
            <div className="border-2 border-indigo-500 p-6 bg-indigo-50 rounded-xl">
              <h4 className="font-bold text-gray-800 mb-4 text-lg">제6조 (지원방안)</h4>
              <p className="text-gray-700 mb-4 font-semibold">
                TFT에 참여하는 모든 위원들에게 행·재정적 지원을 제공한다.
              </p>

              {/* 지원 등급표 */}
              <div className="bg-white rounded-lg p-4 shadow-sm overflow-x-auto">
                <h5 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <span>💰</span> 재정적 지원 기준
                </h5>
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                      <th className="border border-gray-300 px-3 py-2">구분</th>
                      <th className="border border-gray-300 px-3 py-2">S</th>
                      <th className="border border-gray-300 px-3 py-2">A</th>
                      <th className="border border-gray-300 px-3 py-2">B</th>
                      <th className="border border-gray-300 px-3 py-2">C</th>
                      <th className="border border-gray-300 px-3 py-2">D</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-blue-50">
                      <td className="border border-gray-300 px-3 py-2 font-semibold">위원, 간사</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-blue-600">400,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-blue-600">350,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-blue-600">300,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-blue-600">200,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-blue-600">100,000원</td>
                    </tr>
                    <tr className="bg-purple-50">
                      <td className="border border-gray-300 px-3 py-2 font-semibold">실무위원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-purple-600">200,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-purple-600">200,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-purple-600">100,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-purple-600">100,000원</td>
                      <td className="border border-gray-300 px-3 py-2 text-center font-bold text-purple-600">100,000원</td>
                    </tr>
                  </tbody>
                </table>

                {/* 등급 기준 */}
                <div className="mt-6 space-y-2">
                  <h5 className="font-bold text-gray-800 mb-3">📊 프로젝트 등급 기준</h5>
                  <div className="grid gap-2 text-sm">
                    <div className="flex items-start gap-2 p-2 bg-red-50 rounded border-l-4 border-red-500">
                      <span className="font-bold text-red-600 min-w-[30px]">S:</span>
                      <span className="text-gray-700">대학평가, 재정지원사업 (수주 기간의 합이 30억 이상)</span>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-orange-50 rounded border-l-4 border-orange-500">
                      <span className="font-bold text-orange-600 min-w-[30px]">A:</span>
                      <span className="text-gray-700">대학자체평가, 재정지원사업 (20억 이상)</span>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-yellow-50 rounded border-l-4 border-yellow-500">
                      <span className="font-bold text-yellow-600 min-w-[30px]">B:</span>
                      <span className="text-gray-700">재정지원사업 (10억 이상)</span>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-green-50 rounded border-l-4 border-green-500">
                      <span className="font-bold text-green-600 min-w-[30px]">C:</span>
                      <span className="text-gray-700">학과인증평가, AAA평가, 재정지원사업 (3억 이상)</span>
                    </div>
                    <div className="flex items-start gap-2 p-2 bg-blue-50 rounded border-l-4 border-blue-500">
                      <span className="font-bold text-blue-600 min-w-[30px]">D:</span>
                      <span className="text-gray-700">기타 대학의 발전을 위해 필요되는 각종 사업, 재정지원사업 (3억 미만)</span>
                    </div>
                  </div>
                </div>

                {/* 유의사항 */}
                <div className="mt-6 bg-gray-50 p-4 rounded-lg">
                  <h5 className="font-bold text-gray-800 mb-3">⚠️ 유의사항</h5>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>프로젝트별 등급은 성과상여금심사위원회에서 최종 결정</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>재정지원사업 규모는 교비 대응투자를 제외하여 합산</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>연차사업은 최초 수주한 시점을 기준으로 1회만 지급</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>최대 활동기간은 5개월까지만 인정</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>참여위원은 1년에 2과제까지만 인정</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500 mt-1">•</span>
                      <span>참여 정도(참여율)에 따라서 금액이 조정될 수 있음</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 부칙 */}
          <div className="mt-6 pt-6 border-t-2 border-gray-300">
            <p className="text-gray-600 text-sm font-semibold mb-2">부칙</p>
            <ul className="text-gray-600 text-sm space-y-1">
              <li>1. 본 지침은 2016년 3월 1일부터 시행한다.</li>
              <li>2. 본 지침은 2021년 1월 22일부터 시행한다.</li>
              <li>3. 본 지침은 2022년 12월 1일부터 시행한다.</li>
            </ul>
          </div>
        </div>

        {/* 빠른 시작 버튼 */}
        <div className="mt-12 text-center">
          <a href="/bonus-agenda">
            <button className="bg-gray-800 text-white px-12 py-4 rounded-lg text-lg font-bold hover:bg-gray-900 transition-all duration-200 shadow-sm hover:shadow-md">
              지금 바로 시작하기 →
            </button>
          </a>
        </div>
      </main>

      {/* 푸터 */}
      <footer className="bg-gray-900 text-white mt-20 py-8 border-t border-gray-800">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400 text-sm">© 2026 성과상여금심의위원회 시스템. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
