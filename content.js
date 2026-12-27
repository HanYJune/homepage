// 홈페이지의 모든 내용은 이 파일에서 수정합니다. (Edit all site content here.)
// 예시 항목을 실제 내용으로 바꾼 뒤 sample 을 false 로 바꾸면 "Sample entries" 안내가 사라집니다.
const SITE = {
  name: "Yongjun Han",
  sample: true,
  updated: "Updated December 2026",

  // 방문 기록 서버(visit-log 폴더) 주소. 비워 두면 아무것도 기록하지 않고 안내 문구도 숨깁니다.
  visitLog: "https://visit-log.yongjuni2000.workers.dev/",

  // 글씨체: "Inter" (기본) 또는 "Newsreader" (부후보)
  font: "Inter",

  // About 글 옆에 나오는 프로필 사진. 비워 두면 글만 나옵니다.
  portrait: "images/portrait.jpg",
  headline: "Hello, I’m Yongjun Han",
  intro: "This is my corner of the web: the papers I write, the places I have studied, and notes on what I am learning along the way.",
  about: [
    "I am a master’s student in Computer Science and Engineering at Seoul National University, working in the Secure & Reliable Systems Lab (SRSys) with Prof. Dae R. Jeong. My research looks at hardware and system vulnerabilities, from microarchitectural side channels in modern processors to the Linux kernel.",
  ],
  interests: ["Hardware Vulnerability (Microarchitectural Side Channels)", "System Vulnerability (Operating Systems, Linux Kernel)"],

  // Personal 탭의 Contact info. url 은 생략할 수 있습니다.
  contact: [
    { label: "Email", value: "yongjuni2000@snu.ac.kr", url: "mailto:yongjuni2000@snu.ac.kr" },
    { label: "Office", value: "#401, Bldg #301" },
    { label: "Address", value: "1 Gwanak-ro, Gwanak-gu, Seoul, 08826" },
  ],

  // url 을 채우면 링크가 됩니다. 이메일은 "mailto:주소" 형식으로 적으세요.
  links: [
    { label: "Email", url: "mailto:yongjuni2000@snu.ac.kr" },
    { label: "GitHub", url: "https://github.com/HanYJune" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=oV1ir7oAAAAJ&hl=en" },
    { label: "LinkedIn", url: "" },
  ],

  // year 별로 자동으로 묶이고, 최신 연도가 위에 옵니다. summary, links, image(제목 오른쪽 그림)는 생략할 수 있습니다.
  publications: [
    { year: "2027", title: "WHIPLASH: Exploiting Page-Size Prediction for TLB Side Channels in Modern Intel Processor",
      authors: "Yongjun Han, Changmin Yun, Gyulim Kim, and Dae R. Jeong",
      venue: "USENIX Security Symposium (Security 2027)", status: "To appear",
      image: "images/whiplash.png" },
    { year: "2027", title: "Forbidding Load Buffering in Practice: A Study of Arm CPUs and NVIDIA GPUs",
      authors: "Yeji Han, Seonho Lee, Yongjun Han, Soowan Park, Seunghyun Nam, Dae R. Jeong, and Chung-Kil Hur",
      venue: "ACM International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS 2027)", status: "To appear" },
    { year: "2026", title: "BACKPAC: Breaking ARM’s Pointer Authentication Sidechannel Mitigation in Apple M2",
      authors: "Yongjun Han and Dae R. Jeong",
      venue: "ACM Asia-Pacific Workshop on Systems (APSys 2026)",
      links: [{ label: "PDF", url: "https://daeryong.me/han-backpac.pdf" }, { label: "DOI", url: "https://doi.org/10.1145/3838177.3841734" }] },
  ],

  education: [
    { period: "2026 – present", degree: "M.S. in Computer Science and Engineering", school: "Seoul National University",
      detail: "Secure & Reliable Systems Lab (SRSys), led by Prof. Dae R. Jeong.",
      links: [{ label: "Lab website", url: "https://srsys.snu.ac.kr/" }] },
    { period: "2019 – 2025", degree: "B.S. in Computer Science and Engineering", school: "Sungkyunkwan University" },
  ],

  // id 는 영문 소문자, 숫자, 하이픈만 사용하세요. 주소(#post-id)가 됩니다.
  posts: [
    { id: "first-post", date: "December 2026", topic: "Notes", title: "Title of your first post", summary: "A one-sentence summary that makes someone want to read on.",
      body: ["Write the post here, one string per paragraph.", "This second paragraph shows the spacing between paragraphs."] },
    { id: "second-post", date: "December 2026", topic: "Research", title: "Title of your second post", summary: "A one-sentence summary of the second post.",
      body: ["Write the post here, one string per paragraph."] },
  ],
};
