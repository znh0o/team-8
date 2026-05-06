const btn = document.getElementById('btn');
const copyBtn = document.getElementById('copyBtn');

btn.addEventListener("click", generateTags);
copyBtn.addEventListener("click", copyTags);

// 상황별 추천 태그
const tagDB = {
    여행: ["#여행", "#travel", "#여행스타그램", "#힐링", "#trip"],
    카페: ["#카페", "#cafe", "#카페투어", "#디저트", "#coffee"],
    친구: ["#친구", "#우정", "#friends", "#일상", "#행복"],
    바다: ["#바다", "#sea", "#여름", "#휴가", "#beach"],
    학교: ["#학교", "#학생", "#공부", "#일상", "#school"]
};

// 기본 인기 태그
const defaultTags = [
    "#일상", "#데일리", "#소통", "#좋아요", "#instagood",
    "#photooftheday", "#happy", "#love", "#korea", "#selfie"
];

function generateHashtags(text) {
    let words = text.split(" ");
    let result = [];

    // 키워드 기반 태그 추가
    words.forEach(word => {
        for (let key in tagDB) {
            if (word.includes(key)) {
                result.push(...tagDB[key]);
            }
        }
        result.push("#" + word);
    });

    // 랜덤 인기 태그 추가
    let randomTags = defaultTags.sort(() => 0.5 - Math.random()).slice(0, 5);
    result.push(...randomTags);

    // 중복 제거 + 최대 15개
    return [...new Set(result)].slice(0, 15);
}

function generateTags() {
    const desc = document.getElementById('descInput').value;
    const resultBox = document.getElementById('resultBox');
    const tagResult = document.getElementById('tagResult');

    if (!desc) {
        alert("내용을 입력하세요!");
        return;
    }

    const tags = generateHashtags(desc);

    tagResult.innerText = tags.join(" ");
    resultBox.classList.remove('hidden');
}

function copyTags() {
    const tags = document.getElementById('tagResult').innerText;

    navigator.clipboard.writeText(tags).then(() => {
        alert('복사 완료! 🎉');
    });
}
