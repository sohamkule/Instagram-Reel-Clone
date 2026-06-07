const reels = [
    {
        username: "Monkey D. Luffy",
        likeCount: 125400,
        isLiked: false,
        commentCount: 8421,
        shareCount: 3650,
        caption: "The Pirate King journey has only just begun! 🍖",
        video: "./Reels/video1.mp4",
        userProfile: "https://i.pinimg.com/736x/b3/9b/ff/b39bff66b8385afbf063636aca84af8d.jpg",
        isFollowed: false
    },

    {
        username: "Roronoa Zoro",
        likeCount: 98200,
        isLiked: true,
        commentCount: 5320,
        shareCount: 2180,
        caption: "Training until I become the world's greatest swordsman ⚔️",
        video: "./Reels/video2.mp4",
        userProfile: "https://i.pinimg.com/736x/70/79/fe/7079fe09e60184db8f6ca7c9cd3a74cc.jpg",
        isFollowed: true
    },

    {
        username: "Nami",
        likeCount: 143700,
        isLiked: false,
        commentCount: 9210,
        shareCount: 4150,
        caption: "Treasure maps and adventures across the Grand Line 🗺️",
        video: "./Reels/video3.mp4",
        userProfile: "https://i.pinimg.com/736x/4b/72/8a/4b728a865d14da130ff55d60753963b7.jpg",
        isFollowed: false
    },

    {
        username: "Sanji",
        likeCount: 117300,
        isLiked: true,
        commentCount: 6145,
        shareCount: 2840,
        caption: "Cooking for the crew and protecting the ladies ❤️",
        video: "./Reels/video4.mp4",
        userProfile: "https://i.pinimg.com/1200x/f0/aa/9d/f0aa9db141b89ca7e36008c7a20302fd.jpg",
        isFollowed: true
    },

    {
        username: "Tony Tony Chopper",
        likeCount: 156800,
        isLiked: false,
        commentCount: 11230,
        shareCount: 5230,
        caption: "Doctor of the Straw Hats reporting for duty 🩺",
        video: "./Reels/video5.mp4",
        userProfile: "https://i.pinimg.com/736x/3f/46/07/3f460738dbb03ffabb7e582af418fe35.jpg",
        isFollowed: false
    },

    {
        username: "Nico Robin",
        likeCount: 134600,
        isLiked: true,
        commentCount: 7890,
        shareCount: 3420,
        caption: "History always reveals the truth 📖",
        video: "./Reels/video6.mp4",
        userProfile: "https://i.pinimg.com/736x/e3/7e/42/e37e4210a3dd55db23f9dbc9affd0c83.jpg",
        isFollowed: true
    },

    {
        username: "Franky",
        likeCount: 87600,
        isLiked: false,
        commentCount: 4120,
        shareCount: 1980,
        caption: "SUPER! Building the future one invention at a time 🤖",
        video: "./Reels/video7.mp4",
        userProfile: "https://i.pinimg.com/736x/ae/b5/35/aeb535a87637a5178044f518ed2789b2.jpg",
        isFollowed: false
    },

    {
        username: "Brook",
        likeCount: 102500,
        isLiked: true,
        commentCount: 5680,
        shareCount: 2370,
        caption: "Yohohoho! Music is the soul of every adventure 🎻",
        video: "./Reels/video8.mp4",
        userProfile: "https://i.pinimg.com/736x/ba/1a/03/ba1a03be97ab1fd5f2324b7f84c88a9c.jpg",
        isFollowed: true
    },

    {
        username: "Trafalgar Law",
        likeCount: 100,
        isLiked: false,
        commentCount: 14320,
        shareCount: 6870,
        caption: "ROOM. Strategy wins battles before they begin ⚡",
        video: "./Reels/video9.mp4",
        userProfile: "https://i.pinimg.com/736x/7f/9a/96/7f9a962b80b464e278371e86a4b930f9.jpg",
        isFollowed: false
    },

    {
        username: "Portgas D. Ace",
        likeCount: 221400,
        isLiked: true,
        commentCount: 18950,
        shareCount: 9240,
        caption: "The fire of freedom never goes out 🔥",
        video: "./Reels/video10.mp4",
        userProfile: "https://i.pinimg.com/736x/2c/67/f4/2c67f46d9deb5269bb798518760b3a09.jpg",
        isFollowed: true
    }
];



function likesCount(count){
    if(count<1000){
        return count;
    }else{
        return (count/1000).toFixed(1) + "K";
    }
}

let allReels = document.querySelector(".all-reels");

function addData() {
    let sum = '';
    reels.forEach(function (elem, idx) {
        sum = sum + `                <div class="reel" id="${idx}" >
                    <video autoplay loop muted src="${elem.video}"></video>
                    <div class="heart-animation">
                        <i class="ri-heart-3-fill"></i>
                    </div>
                    
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}" alt="">
                            <h4>${elem.username}</h4>
                            <button data-button="${idx}" class = "follow">${elem.isFollowed ? "Unfollow" : "Follow"}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div data-like="${idx}" class="like">
                            <h4 class="love-icon icon">${elem.isLiked ? `<i class=" love ri-heart-3-fill"></i>` : `<i class="ri-heart-3-line"></i>`}</h4>
                            <h6>${likesCount(elem.likeCount)}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon icon"><i class="ri-send-ins-line"></i></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="more">
                            <h4 class="more-icon icon"><i class="ri-more-2-fill"></i></i></i></h4>
                        </div>
                    </div>
                </div>`
    })


    allReels.innerHTML = sum;
}
addData();

allReels.addEventListener("dblclick", function (dets, idx) {

    let reel = dets.target.closest(".reel");
    let heart = reel.querySelector(".heart-animation");
    let index = reel.id;

    let likeDiv = reel.querySelector(".like")
    let likeIcon = likeDiv.querySelector("i");
    let likeCount = likeDiv.querySelector("h6");

    if (!reels[index].isLiked) {
        reels[index].likeCount++;
        reels[index].isLiked = true;

        likeIcon.classList.remove("ri-heart-3-line");
        likeIcon.classList.add("ri-heart-3-fill", "love");
    }

    likeCount.textContent = likesCount(reels[index].likeCount);




    heart.classList.add("show-heart");
    heart.addEventListener("animationend", function () {
        heart.classList.remove("show-heart");
    })
})


allReels.addEventListener("click", function (dets) {
    let likeBtn = dets.target.closest(".like");

    if (likeBtn) {
        let likeIndex = likeBtn.dataset.like;
        let likeIcon = likeBtn.querySelector("i");
        let likeCount = likeBtn.querySelector("h6");

        if (!reels[likeIndex].isLiked) {
            reels[likeIndex].likeCount++;
            reels[likeIndex].isLiked = true;

            likeIcon.classList.remove("ri-heart-3-line");
            likeIcon.classList.add("ri-heart-3-fill", "love");
        } else {
            reels[likeIndex].likeCount--;
            reels[likeIndex].isLiked = false;

            likeIcon.classList.add("ri-heart-3-line");
            likeIcon.classList.remove("ri-heart-3-fill", "love");
        }

        likeCount.textContent = likesCount(reels[likeIndex].likeCount);
    }

    let followBtn = dets.target.closest(".follow");

    if (followBtn) {
        let btnIndex = followBtn.dataset.button;

        if (!reels[btnIndex].isFollowed) {
            reels[btnIndex].isFollowed = true;
            followBtn.textContent = "Unfollow"
        } else {
            reels[btnIndex].isFollowed = false;
            followBtn.textContent = "Follow"
        }
    }




})