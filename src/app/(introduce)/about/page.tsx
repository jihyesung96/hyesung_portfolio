export default function Page() {
  return (
    <div className="flex w-full bg-gray-100 h-[calc(100vh-56px)] ">
      {/* 좌측 프로필 이미지 */}
      <div className="flex flex-col w-1/4 ">
        <div>프로필 이미지</div>
        <div>이름</div>
        <div>소개</div>
      </div>
      {/* 우측 소개 텍스트 */}
      <div className="flex flex-col w-3/4">
        <div>
          <h1>
            "사용자 경험을 최우선으로 생각하는 Front-End Developer"
            <br />
            안녕하세요, 프론트엔드 개발자 지혜성입니다.
          </h1>
          <p></p>
        </div>
      </div>
    </div>
  );
}
