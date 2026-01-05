
<script>
document.addEventListener("DOMContentLoaded", function () {

    const productData = [
    {
        title: "2025 한국산업의 브랜드 파워(K-BPI)",
        rank: "소화제 부문 '21년 연속' 1위 Golden Brand 선정",
        desc: "활명수 [일반의약품] 소화기관용약 식욕감퇴(식욕부진), 위부팽만감, 소화불량, 과식, 체함, 구역, 구토 자세히 보기"
    },
    {
        title: "국민 상처 치료제",
        rank: "상처치료제 부문 1위",
        desc: "후시딘 설명입니다"
    },
    {
        title: "감기약 대표 브랜드",
        rank: "감기약 스테디셀러",
        desc: "판콜 설명입니다"
    }
    ];

    const infoTitle = document.getElementById("infoTitle");
    const infoRank  = document.getElementById("infoRank");
    const infoDesc  = document.getElementById("infoDesc");

    function updateInfo(index) {
    infoTitle.textContent = productData[index].title;
    infoRank.textContent  = productData[index].rank;
    infoDesc.textContent  = productData[index].desc;
    }

    updateInfo(0);

    new Swiper(".product-swiper", {
    on: {
        slideChange() {
        updateInfo(this.realIndex);
    }
    }
    });

    });
    </script>

    <script>
    const menuItems = document.querySelectorAll('.gnb a');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
        menuItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
    });
</script>