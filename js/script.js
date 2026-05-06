const btn = document.getElementById('btn');
const copyBtn = document.getElementById('copyBtn');

btn.addEventListener("click", generateTags);
copyBtn.addEventListener("click", copyTags);

async function generateTags() {
    const desc = document.getElementById('descInput').value;

    // 🔴 API 키 여기에 넣기
    const API_KEY = 'AIzaSyBUfO9gWHXzlSkswhVPB39_3hu0tOxr0Sg';

    if (!desc) {
        alert('사진 설명을 입력해주세요!');
        return;
    }

    const loading = document.getElementById('loading');
    const resultBox = document.getElementById('resultBox');
    const tagResult = document.getElementById('tagResult');

    btn.disabled = true;
    btn.classList.add('opacity-50');
    loading.classList.remove('hidden');
    resultBox.classList.add('hidden');

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: `사용자의 사진 설명: "${desc}"
위 설명을 바탕으로 인스타 해시태그 15개 생성. 해시태그만 출력.`
                    }]
                }]
            })
        });

        const data = await response.json();
        const tags = data.candidates[0].content.parts[0].text;

        tagResult.innerText = tags;
        resultBox.classList.remove('hidden');

    } catch (error) {
        alert('에러 발생! API 키 확인하세요.');
    } finally {
        btn.disabled = false;
        btn.classList.remove('opacity-50');
        loading.classList.add('hidden');
    }
}

function copyTags() {
    const tags = document.getElementById('tagResult').innerText;

    navigator.clipboard.writeText(tags).then(() => {
        alert('복사 완료! 🎉');
    });
}