

$(document).ready(function () {
    $('header .bbt').click(function () {
        $('.gnd_on').toggle()
        $('.bbt').toggleClass('on')
        $('.login').toggle()
    })


    $(function () {
        $('.sub-toggle').click(function () {
            const thisEl = $(this)
            const wrap = thisEl.next('.mn3_wrap, .mu3_wrap');
            const openIcon = thisEl.find('.open')
            const closeIcon = thisEl.find('.close')

            if (wrap.is(':visible')) {
                wrap.slideUp()
                thisEl.removeClass('active')
            } else {
                wrap.slideDown()
                thisEl.addClass('active')
            }
        })
    })

    $(function(){
        $('.fms').click(function(){
            $('.family_list').slideToggle()
        })
    })


    // mainpage1
    $('.mainpage1 .play_box').click(function () {
        swiper1.autoplay.stop()
        $('.mainpage1 .play_box').hide()
        $('.mainpage1 .slide_play').show()
    });

    $('.mainpage1 .slide_play').click(function () {
        swiper1.autoplay.start()
        $('.mainpage1 .slide_play').hide()
        $('.mainpage1 .play_box').show()
    })

    // article3_sp
    $('.article3_sp .slide_pause_on').click(function () {
        console.log('ddd')
        swiper2.autoplay.stop();
        $('.article3_sp .slide_pause_on').hide()
        $('.article3_sp .slide_play').show()
    })

    $('.article3_sp .slide_play').click(function () {
        swiper2.autoplay.start()
        $('.article3_sp .slide_play').hide()
        $('.article3_sp .slide_pause_on').show()
    })

    // 초기 상태
    $('.mainpage1 .slide_play').hide()
    $('.article3_sp .slide_play').hide()



    const pauseBtn = document.querySelector(".pause_box .pause_on")
    const playImg = pauseBtn.querySelector('img[alt="멈춤"]')
    const pauseImg = pauseBtn.querySelector('img[alt="재생"]')

    // 초기 상태: 재생 중이니까 '멈춤' 아이콘만 보이도록
    playImg.style.display = "block"
    pauseImg.style.display = "none"

    pauseBtn.addEventListener("click", () => {
        if (swiper.autoplay.running) {
            swiper.autoplay.stop();
            playImg.style.display = "none"
            pauseImg.style.display = "block"
        } else {
            swiper.autoplay.start();
            playImg.style.display = "block"
            pauseImg.style.display = "none"
        }
    });


    $('header .mn1').hover(function () {
        $('.menu_second').langht()
    })

    $('header').mouseenter(function () {
        $('header').addClass('down')
    })
    $('header').mouseleave(function () {
        $('header').removeClass('down')
    })

    $('#chatbot').bind('click', function (e) {
        window.open('https://chatbot.kftc.or.kr/kftcChatbot/chatbot.do',
            '금융결제원챗봇',
            'width=460px, height=920px, left=50, top=100, status=no, location=no, toolbar=no, menubar=no, scrollbars=no, resizable=yes');
    })

    $(".fms").on("click", function (e) {
        e.stopPropagation()
        $(".family_list").toggle()// 또는 slideToggle()
    })

    // 다른 곳 클릭 시 닫히도록 (선택사항)
    $(document).on("click", function () {
        $(".family_list").hide()
    })

})
