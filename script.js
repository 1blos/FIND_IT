
// ========================================
// FIND IT - 캠퍼스 분실물 통합 서비스
// ========================================

// HTML 요소 가져오기
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const typeFilter = document.getElementById("typeFilter");
const locationFilter = document.getElementById("locationFilter");
const dateFilter = document.getElementById("dateFilter");
const sortFilter = document.getElementById("sortFilter");
const resetFilter = document.getElementById("resetFilter");

const itemList = document.getElementById("itemList");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

const registerForm = document.getElementById("registerForm");
const itemType = document.getElementById("itemType");
const itemName = document.getElementById("itemName");
const itemLocation = document.getElementById("itemLocation");
const itemDate = document.getElementById("itemDate");
const itemDescription = document.getElementById("itemDescription");
const itemImage = document.getElementById("itemImage");
const imagePreview = document.getElementById("imagePreview");
const previewImage = document.getElementById("previewImage");
const removeImage = document.getElementById("removeImage");

const detailModal = document.getElementById("detailModal");
const closeDetail = document.getElementById("closeDetail");
const detailImageArea = document.getElementById("detailImageArea");
const detailEmoji = document.getElementById("detailEmoji");
const detailType = document.getElementById("detailType");
const detailStatus = document.getElementById("detailStatus");
const detailName = document.getElementById("detailName");
const detailDescription = document.getElementById("detailDescription");
const detailLocation = document.getElementById("detailLocation");
const detailDate = document.getElementById("detailDate");
const detailCreated = document.getElementById("detailCreated");
const statusBtn = document.getElementById("statusBtn");
const inquiryBtn = document.getElementById("inquiryBtn");

const inquiryModal = document.getElementById("inquiryModal");
const closeInquiry = document.getElementById("closeInquiry");
const inquiryItemName = document.getElementById("inquiryItemName");
const inquiryForm = document.getElementById("inquiryForm");
const inquiryMessage = document.getElementById("inquiryMessage");
const inquiryList = document.getElementById("inquiryList");

// ========================================
// 날짜 처리
// ========================================

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function formatDate(date) {
  if (!date) return "-";

  const parts = date.split("-");
  if (parts.length !== 3) return date;

  return `${parts[0]}.${parts[1]}.${parts[2]}`;
}

// 등록 날짜의 기본값을 오늘로 설정
itemDate.value = getToday();

// ========================================
// 물건 이모지 설정
// ========================================

function getEmoji(name) {
  const text = name.toLowerCase();

  if (text.includes("지갑")) return "👛";
  if (text.includes("이어폰")) return "🎧";
  if (text.includes("우산")) return "☂️";
  if (text.includes("가방")) return "🎒";
  if (text.includes("휴대폰") || text.includes("핸드폰")) return "📱";
  if (text.includes("노트북")) return "💻";
  if (text.includes("학생증")) return "🪪";
  if (text.includes("열쇠")) return "🔑";
  if (text.includes("책")) return "📚";
  if (text.includes("텀블러")) return "🥤";

  return "📦";
}

// ========================================
// 데이터 저장 및 불러오기
// ========================================

const STORAGE_KEY = "findItFinalItems";

function createSampleItems() {
  const today = getToday();

  return [
    {
      id: "sample-1",
      type: "분실물",
      name: "검은색 무선 이어폰",
      location: "도서관",
      date: today,
      description: "검은색 케이스가 있는 무선 이어폰입니다. 도서관 열람실에서 잃어버렸습니다.",
      image: "",
      status: "보관 중",
      createdAt: today,
      inquiries: []
    },
    {
      id: "sample-2",
      type: "습득물",
      name: "갈색 가죽 지갑",
      location: "학생회관",
      date: today,
      description: "학생회관 근처에서 발견한 갈색 가죽 지갑입니다.",
      image: "",
      status: "보관 중",
      createdAt: today,
      inquiries: []
    },
    {
      id: "sample-3",
      type: "분실물",
      name: "투명 우산",
      location: "강의실",
      date: today,
      description: "투명한 비닐 소재의 우산입니다. 강의실에 두고 온 것 같습니다.",
      image: "",
      status: "보관 중",
      createdAt: today,
      inquiries: []
    },
    {
      id: "sample-4",
      type: "습득물",
      name: "검은색 가방",
      location: "식당",
      date: today,
      description: "교내 식당에서 발견한 검은색 가방입니다.",
      image: "",
      status: "반환 완료",
      createdAt: today,
      inquiries: []
    }
  ];
}

function loadItems() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
      return createSampleItems();
    }

    const parsedData = JSON.parse(savedData);

    if (!Array.isArray(parsedData)) {
      return createSampleItems();
    }

    return parsedData.map((item, index) => ({
      ...item,
      id: item.id || `old-${Date.now()}-${index}`,
      status: item.status || "보관 중",
      inquiries: Array.isArray(item.inquiries) ? item.inquiries : [],
      image: item.image || ""
    }));
  } catch (error) {
    console.error("데이터 불러오기 오류:", error);
    alert("저장된 데이터를 불러오지 못했습니다. 브라우저 저장 공간을 확인해 주세요.");
    return createSampleItems();
  }
}

let items = loadItems();
let selectedItemId = null;
let selectedImageData = "";

// 데이터 저장
function saveItems() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (error) {
    console.error("데이터 저장 오류:", error);

    alert(
      "저장 공간이 부족하거나 브라우저에서 저장을 허용하지 않습니다. " +
      "사진 용량을 줄이거나 일부 등록 데이터를 삭제해 주세요."
    );

    return false;
  }
}

// 처음 실행한 경우 예시 데이터 저장
if (localStorage.getItem(STORAGE_KEY) === null) {
  saveItems();
}

// ========================================
// 카드 생성
// ========================================

function createCard(item) {
  const card = document.createElement("article");
  card.className = "item-card";
  card.dataset.itemId = item.id;
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `${item.name} 상세 정보 보기`);

  const imageArea = document.createElement("div");
  imageArea.className = "card-image";

  if (item.image) {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `${item.name} 사진`;
    imageArea.appendChild(image);
  } else {
    const emoji = document.createElement("span");
    emoji.className = "card-emoji";
    emoji.textContent = getEmoji(item.name);
    imageArea.appendChild(emoji);
  }

  const body = document.createElement("div");
  body.className = "card-body";

  const tags = document.createElement("div");
  tags.className = "card-tags";

  const typeBadge = document.createElement("span");
  typeBadge.className = "type-badge";
  typeBadge.textContent = item.type;

  if (item.type === "습득물") {
    typeBadge.classList.add("found");
  }

  const statusBadge = document.createElement("span");
  statusBadge.className = "status-badge";
  statusBadge.textContent = item.status;

  if (item.status === "반환 완료") {
    statusBadge.classList.add("completed");
  }

  tags.append(typeBadge, statusBadge);

  const title = document.createElement("h3");
  title.textContent = item.name;

  const location = document.createElement("p");
  location.textContent = `📍 ${item.location}`;

  const date = document.createElement("p");
  date.className = "card-date";
  date.textContent = `등록 날짜 · ${formatDate(item.date)}`;

  body.append(tags, title, location, date);
  card.append(imageArea, body);

  return card;
}

// ========================================
// 목록 표시
// ========================================

function renderItems() {
  itemList.innerHTML = "";

  const keyword = searchInput.value.trim().toLowerCase();
  const selectedType = typeFilter.value;
  const selectedLocation = locationFilter.value;
  const selectedDate = dateFilter.value;
  const sortType = sortFilter.value;

  let filteredItems = items.filter(item => {
    const searchText = [
      item.name,
      item.location,
      item.description,
      item.type
    ].join(" ").toLowerCase();

    const matchesKeyword = searchText.includes(keyword);
    const matchesType =
      selectedType === "전체" || item.type === selectedType;
    const matchesLocation =
      selectedLocation === "전체" || item.location === selectedLocation;
    const matchesDate =
      selectedDate === "" || item.date === selectedDate;

    return (
      matchesKeyword &&
      matchesType &&
      matchesLocation &&
      matchesDate
    );
  });

  // 정렬
  filteredItems.sort((a, b) => {
    const dateA = a.createdAt || a.date || "";
    const dateB = b.createdAt || b.date || "";

    if (sortType === "oldest") {
      return dateA.localeCompare(dateB);
    }

    return dateB.localeCompare(dateA);
  });

  filteredItems.forEach(item => {
    itemList.appendChild(createCard(item));
  });

  resultCount.textContent = filteredItems.length;
  emptyState.hidden = filteredItems.length !== 0;
}

// ========================================
// 검색 및 필터
// ========================================

searchBtn.addEventListener("click", renderItems);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    renderItems();
  }
});

searchInput.addEventListener("input", renderItems);
typeFilter.addEventListener("change", renderItems);
locationFilter.addEventListener("change", renderItems);
dateFilter.addEventListener("change", renderItems);
sortFilter.addEventListener("change", renderItems);

resetFilter.addEventListener("click", () => {
  searchInput.value = "";
  typeFilter.value = "전체";
  locationFilter.value = "전체";
  dateFilter.value = "";
  sortFilter.value = "latest";

  renderItems();
});

// ========================================
// 사진 선택 및 미리 보기
// ========================================

itemImage.addEventListener("change", () => {
  const file = itemImage.files[0];

  if (!file) return;

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    alert("JPG, PNG, WEBP 형식의 이미지 파일만 등록할 수 있습니다.");
    itemImage.value = "";
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("사진은 2MB 이하의 파일만 등록할 수 있습니다.");
    itemImage.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = event => {
    selectedImageData = event.target.result;
    previewImage.src = selectedImageData;
    imagePreview.hidden = false;
  };

  reader.onerror = () => {
    alert("사진을 읽지 못했습니다. 다른 파일을 선택해 주세요.");
    itemImage.value = "";
  };

  reader.readAsDataURL(file);
});

// 사진 삭제
removeImage.addEventListener("click", () => {
  selectedImageData = "";
  itemImage.value = "";
  previewImage.src = "";
  imagePreview.hidden = true;
});

// ========================================
// 물건 등록
// ========================================

registerForm.addEventListener("submit", event => {
  event.preventDefault();

  const type = itemType.value;
  const name = itemName.value.trim();
  const location = itemLocation.value;
  const date = itemDate.value;
  const description = itemDescription.value.trim();

  if (!name || !location || !date || !description) {
    alert("필수 항목을 모두 입력해 주세요.");
    return;
  }

  if (date > getToday()) {
    alert("미래 날짜는 등록할 수 없습니다.");
    return;
  }

  const newItem = {
    id: `item-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type,
    name,
    location,
    date,
    description,
    image: selectedImageData,
    status: "보관 중",
    createdAt: getToday(),
    inquiries: []
  };

  items.unshift(newItem);

  if (!saveItems()) {
    items.shift();
    return;
  }

  registerForm.reset();

  selectedImageData = "";
  itemImage.value = "";
  imagePreview.hidden = true;
  previewImage.src = "";
  itemDate.value = getToday();

  searchInput.value = "";
  typeFilter.value = "전체";
  locationFilter.value = "전체";
  dateFilter.value = "";
  sortFilter.value = "latest";

  renderItems();

  alert("물건이 성공적으로 등록되었습니다!");

  document.getElementById("items").scrollIntoView({
    behavior: "smooth"
  });
});

// ========================================
// 상세 정보 열기
// ========================================

function openDetail(itemId) {
  const item = items.find(data => String(data.id) === String(itemId));

  if (!item) return;

  selectedItemId = item.id;

  detailType.textContent = item.type;
  detailType.className =
    item.type === "습득물" ? "type-badge found" : "type-badge";

  detailName.textContent = item.name;
  detailDescription.textContent = item.description;
  detailLocation.textContent = item.location;
  detailDate.textContent = formatDate(item.date);
  detailCreated.textContent = formatDate(item.createdAt);

  updateStatusDisplay(item.status);

  // 사진이 있으면 사진, 없으면 이모지 표시
  detailImageArea.innerHTML = "";

  if (item.image) {
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = `${item.name} 사진`;
    detailImageArea.appendChild(image);
  } else {
    const emoji = document.createElement("span");
    emoji.textContent = getEmoji(item.name);
    detailImageArea.appendChild(emoji);
  }

  detailModal.hidden = false;
  document.body.style.overflow = "hidden";
}

// 카드 클릭 이벤트
itemList.addEventListener("click", event => {
  const card = event.target.closest(".item-card");

  if (!card) return;

  openDetail(card.dataset.itemId);
});

// 키보드로 카드 열기
itemList.addEventListener("keydown", event => {
  if (
    event.key !== "Enter" &&
    event.key !== " "
  ) return;

  const card = event.target.closest(".item-card");

  if (!card) return;

  event.preventDefault();
  openDetail(card.dataset.itemId);
});

// ========================================
// 물건 상태 변경
// ========================================

function updateStatusDisplay(status) {
  detailStatus.textContent = status;

  if (status === "반환 완료") {
    detailStatus.classList.add("completed");
    statusBtn.textContent = "보관 중으로 변경";
  } else {
    detailStatus.classList.remove("completed");
    statusBtn.textContent = "반환 완료로 변경";
  }
}

statusBtn.addEventListener("click", () => {
  const item = items.find(data => data.id === selectedItemId);

  if (!item) return;

  const oldStatus = item.status;

  item.status =
    item.status === "반환 완료" ? "보관 중" : "반환 완료";

  if (!saveItems()) {
    item.status = oldStatus;
    return;
  }

  updateStatusDisplay(item.status);
  renderItems();

  alert(`물건 상태가 '${item.status}'으로 변경되었습니다.`);
});

// ========================================
// 문의 기능
// ========================================

function renderInquiries(item) {
  inquiryList.innerHTML = "";

  if (!item.inquiries || item.inquiries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-inquiry";
    empty.textContent = "아직 작성된 문의가 없습니다.";
    inquiryList.appendChild(empty);
    return;
  }

  item.inquiries.forEach(inquiry => {
    const entry = document.createElement("div");
    entry.className = "inquiry-entry";

    const message = document.createElement("p");
    message.textContent = inquiry.message;

    const date = document.createElement("small");
    date.textContent = `작성일 · ${formatDate(inquiry.date)}`;

    entry.append(message, date);
    inquiryList.appendChild(entry);
  });
}

inquiryBtn.addEventListener("click", () => {
  const item = items.find(data => data.id === selectedItemId);

  if (!item) return;

  inquiryItemName.textContent = `문의 대상: ${item.name}`;
  inquiryMessage.value = "";

  renderInquiries(item);

  detailModal.hidden = true;
  inquiryModal.hidden = false;
});

// 문의 내용 저장
inquiryForm.addEventListener("submit", event => {
  event.preventDefault();

  const item = items.find(data => data.id === selectedItemId);
  const message = inquiryMessage.value.trim();

  if (!item) return;

  if (!message) {
    alert("문의 내용을 입력해 주세요.");
    return;
  }

  if (!Array.isArray(item.inquiries)) {
    item.inquiries = [];
  }

  const inquiry = {
    id: `inquiry-${Date.now()}`,
    message,
    date: getToday()
  };

  item.inquiries.push(inquiry);

  if (!saveItems()) {
    item.inquiries.pop();
    return;
  }

  inquiryMessage.value = "";
  renderInquiries(item);

  alert("문의 내용이 저장되었습니다.");
});

// ========================================
// 모달 닫기
// ========================================

function closeDetailModal() {
  detailModal.hidden = true;
  document.body.style.overflow = "";
}

function closeInquiryModal() {
  inquiryModal.hidden = true;
  document.body.style.overflow = "";
}

closeDetail.addEventListener("click", closeDetailModal);
closeInquiry.addEventListener("click", closeInquiryModal);

detailModal.addEventListener("click", event => {
  if (event.target === detailModal) {
    closeDetailModal();
  }
});

inquiryModal.addEventListener("click", event => {
  if (event.target === inquiryModal) {
    closeInquiryModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (!inquiryModal.hidden) {
      closeInquiryModal();
    } else if (!detailModal.hidden) {
      closeDetailModal();
    }
  }
});

// ========================================
// 처음 화면 표시
// ========================================

renderItems();

