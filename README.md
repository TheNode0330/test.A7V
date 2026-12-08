# test.A7V
一个测试网页

<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#07080a">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2307080a'/%3E%3Ccircle cx='16' cy='16' r='9' fill='none' stroke='%23e8734a' stroke-width='2'/%3E%3Ccircle cx='16' cy='16' r='3' fill='%23e8734a'/%3E%3C/svg%3E">
<meta name="description" content="SONY α7 V 线上展厅 · 课程演示示例页">
<title>SONY α7 V · 线上展厅</title>
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- 氛围层 -->
<div class="grain" aria-hidden="true"></div>
<div class="glow" id="glow" aria-hidden="true"></div>
<div class="progress" aria-hidden="true"><i id="bar"></i></div>

<!-- 右侧展区索引 -->
<nav class="index" aria-label="展区索引">
  <a href="#hall-01"><i></i><span>序</span></a>
  <a href="#hall-02"><i></i><span>机身</span></a>
  <a href="#hall-03"><i></i><span>影像</span></a>
  <a href="#hall-04"><i></i><span>数字</span></a>
  <a href="#hall-05"><i></i><span>尾厅</span></a>
</nav>

<!-- ============ 首屏 ============ -->
<header class="hero">
  <div class="hero__bg" aria-hidden="true"></div>
  <div class="hero__grid" aria-hidden="true"></div>
  <div class="hero__mark" aria-hidden="true">α</div>

  <div class="hero__fig" data-parallax="0.12" aria-hidden="true">
    <img src="assets/camera-front.svg" alt="">
  </div>
  <div class="hero__veil" aria-hidden="true"></div>

  <div class="hero__inner">
    <p class="kicker">SONY · ALPHA · 线上展厅</p>
    <h1 class="hero__title">A7<em>V</em></h1>
    <p class="hero__sub">为静止的世界，按下一次快门。</p>
    <p class="hero__meta">α7 V ／ A7M5 · 全画幅 · 33.9MP</p>
  </div>

  <a class="scroll-cue" href="#hall-01">入 馆<i></i></a>
</header>

<!-- 跑马灯 -->
<div class="ticker" aria-hidden="true">
  <div class="ticker__row">
    <span>SONY α7 V</span><span>33.9 MP FULL-FRAME</span><span>8K 30P</span><span>759 AF POINTS</span><span>REAL-TIME TRACKING</span><span>5-AXIS IBIS</span>
    <span>SONY α7 V</span><span>33.9 MP FULL-FRAME</span><span>8K 30P</span><span>759 AF POINTS</span><span>REAL-TIME TRACKING</span><span>5-AXIS IBIS</span>
  </div>
</div>

<main>

  <!-- ============ 01 序 ============ -->
  <section class="hall" id="hall-01">
    <div class="hall__head reveal">
      <p class="num">01 ／ 序 · Prologue</p>
      <h2>光一直在那里，<br>相机只是学会了记录它。</h2>
    </div>
    <div class="reveal" style="--d:.12s">
      <p class="lead">
        这是一台为<em>观察</em>而造的机器。它不负责决定你拍什么，只负责让按下快门的那一刻，
        尽可能少地留下遗憾。
      </p>
      <p class="lead">
        本展厅分四个部分：先看机身，再看影像，然后是数字，最后是它留给你的一句话。
      </p>
    </div>
  </section>

  <!-- ============ 02 机身 ============ -->
  <section class="hall" id="hall-02">
    <div class="hall__head reveal">
      <p class="num">02 ／ 机身 · Body</p>
      <h2>一台让你忘记它的机器。</h2>
    </div>

    <div class="anatomy">
      <div class="anatomy__stage reveal" aria-label="机身结构图">
        <img src="assets/camera-front.svg" alt="α7 V 机身正面结构示意">

        <button class="hotspot" style="left:43.8%;top:21.7%" data-hot data-id="evf"
                data-num="02-1" data-title="电子取景器" data-en="ELECTRONIC VIEWFINDER"
                data-desc="368 万点 OLED 取景器。翻转屏收起来的时候，它就是你和场景之间唯一的窗口。"
                data-spec="分辨率::368 万点 | 刷新率::120 fps"
                aria-label="查看电子取景器"></button>

        <button class="hotspot" style="left:73.6%;top:23%" data-hot data-id="shutter"
                data-num="02-2" data-title="快门" data-en="SHUTTER"
                data-desc="机械快门 1/8000 秒。按下去的那一下，是整套系统里唯一有触感的部分。"
                data-spec="机械快门::1/8000 s | 连拍::30 fps"
                aria-label="查看快门"></button>

        <button class="hotspot" style="left:81.2%;top:27.1%" data-hot data-id="dial"
                data-num="02-3" data-title="拨盘" data-en="DIAL"
                data-desc="前拨盘管光圈，后拨盘管快门。不用进菜单，两只手各管一个参数。"
                data-spec="模式::P / A / S / M | 自定义::可编程"
                aria-label="查看拨盘"></button>

        <button class="hotspot" style="left:49%;top:57.1%" data-hot data-id="mount"
                data-num="02-4" data-title="卡口" data-en="MOUNT"
                data-desc="E 卡口，短法兰距。它决定这台机器能接什么镜头，也决定它能小到什么程度。"
                data-spec="卡口::E-mount | 法兰距::18 mm"
                aria-label="查看卡口"></button>

        <button class="hotspot" style="left:79%;top:67%" data-hot data-id="grip"
                data-num="02-5" data-title="手柄" data-en="GRIP"
                data-desc="深手柄，手指有落点。它不参与任何参数，却是长时间拍摄里最影响手感的部分。"
                data-spec="电池::NP-FZ100 | 续航::约 600 张"
                aria-label="查看手柄"></button>
      </div>

      <div class="reveal" style="--d:.1s">
        <ul class="parts">
          <li><button data-hot data-id="evf" data-num="02-1" data-title="电子取景器" data-en="ELECTRONIC VIEWFINDER"
                data-desc="368 万点 OLED 取景器。翻转屏收起来的时候，它就是你和场景之间唯一的窗口。"
                data-spec="分辨率::368 万点 | 刷新率::120 fps">
            <span class="no">01</span><span class="t">电子取景器</span><span class="en">EVF</span></button></li>
          <li><button data-hot data-id="shutter" data-num="02-2" data-title="快门" data-en="SHUTTER"
                data-desc="机械快门 1/8000 秒。按下去的那一下，是整套系统里唯一有触感的部分。"
                data-spec="机械快门::1/8000 s | 连拍::30 fps">
            <span class="no">02</span><span class="t">快门</span><span class="en">SHUTTER</span></button></li>
          <li><button data-hot data-id="dial" data-num="02-3" data-title="拨盘" data-en="DIAL"
                data-desc="前拨盘管光圈，后拨盘管快门。不用进菜单，两只手各管一个参数。"
                data-spec="模式::P / A / S / M | 自定义::可编程">
            <span class="no">03</span><span class="t">拨盘</span><span class="en">DIAL</span></button></li>
          <li><button data-hot data-id="mount" data-num="02-4" data-title="卡口" data-en="MOUNT"
                data-desc="E 卡口，短法兰距。它决定这台机器能接什么镜头，也决定它能小到什么程度。"
                data-spec="卡口::E-mount | 法兰距::18 mm">
            <span class="no">04</span><span class="t">卡口</span><span class="en">MOUNT</span></button></li>
          <li><button data-hot data-id="grip" data-num="02-5" data-title="手柄" data-en="GRIP"
                data-desc="深手柄，手指有落点。它不参与任何参数，却是长时间拍摄里最影响手感的部分。"
                data-spec="电池::NP-FZ100 | 续航::约 600 张">
            <span class="no">05</span><span class="t">手柄</span><span class="en">GRIP</span></button></li>
        </ul>
        <p class="note">点击图中的圆点或右侧条目，查看对应部件的展签。</p>
      </div>
    </div>
  </section>

  <!-- ============ 03 影像 ============ -->
  <section class="hall" id="hall-03">
    <div class="hall__head reveal">
      <p class="num">03 ／ 影像 · Imaging</p>
      <h2>三种光线，同一种从容。</h2>
    </div>

    <div class="gallery">
      <figure class="shot reveal">
        <img src="assets/sample-coast.svg" alt="暮色海岸样片">
        <figcaption>
          <h3>暮色海岸</h3>
          <p>1/250s · f/2.8 · ISO 100</p>
        </figcaption>
      </figure>
      <figure class="shot reveal" style="--d:.14s">
        <img src="assets/sample-night.svg" alt="城市夜行样片">
        <figcaption>
          <h3>城市夜行</h3>
          <p>1/60s · f/1.8 · ISO 3200</p>
        </figcaption>
      </figure>
      <figure class="shot reveal" style="--d:.28s">
        <img src="assets/sample-snow.svg" alt="雪线之上样片">
        <figcaption>
          <h3>雪线之上</h3>
          <p>1/1000s · f/5.6 · ISO 200</p>
        </figcaption>
      </figure>
    </div>
    <p class="note reveal">以上为示意图，用于展示版面与悬停交互。</p>
  </section>

  <!-- ============ 04 数字 ============ -->
  <section class="hall" id="hall-04">
    <div class="hall__head reveal">
      <p class="num">04 ／ 数字 · Numbers</p>
      <h2>规格不是用来背的。</h2>
    </div>

    <div class="stats reveal">
      <div class="stat">
        <strong><span data-count="33.9" data-dec="1">0</span><sup>MP</sup></strong>
        <span class="stat__label">Full-frame Sensor</span>
      </div>
      <div class="stat">
        <strong><span data-count="759">0</span><sup>PTS</sup></strong>
        <span class="stat__label">Phase-detect AF</span>
      </div>
      <div class="stat">
        <strong><span data-count="30">0</span><sup>FPS</sup></strong>
        <span class="stat__label">Continuous Drive</span>
      </div>
      <div class="stat">
        <strong><span data-count="8" data-suffix="K">0K</span><sup>VIDEO</sup></strong>
        <span class="stat__label">30p Recording</span>
      </div>
    </div>
    <p class="note reveal">以上参数为课程演示用示意数据，不代表真实产品。</p>
  </section>

  <!-- ============ 05 尾厅 ============ -->
  <section class="hall epilogue" id="hall-05">
    <p class="num reveal">05 ／ 尾厅 · Epilogue</p>
    <h2 class="reveal" style="--d:.1s">展毕 · 谢谢参观</h2>
    <div class="credits reveal" style="--d:.2s">
      本页为课程演示示例 · 参数与图片均为示意<br>
      SONY α7 V ／ α7M5 · 线上展厅<br>
      ONLINE SHOWROOM · 2026
    </div>
    <a class="to-top reveal" href="#top" style="--d:.3s">回到序厅 ↑</a>
  </section>

</main>

<footer class="footer">
  <p>DEMO PAGE · 仅用于课程演示与静态托管测试</p>
</footer>

<!-- 展签面板 -->
<div class="scrim" id="scrim"></div>
<aside class="panel" id="panel" aria-hidden="true" aria-label="展签详情">
  <button class="panel__close" aria-label="关闭展签">✕</button>
  <p class="panel__num" id="panelNum"></p>
  <h3 id="panelTitle"></h3>
  <p class="panel__en" id="panelEn"></p>
  <p class="panel__desc" id="panelDesc"></p>
  <dl class="panel__spec" id="panelSpec"></dl>
</aside>

<script src="js/main.js"></script>
</body>
</html>


