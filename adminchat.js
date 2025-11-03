window.adminCommandsServerObject = new chat.server();
window.adminCommandsAudioObject = new chat.audio();
window.onjoin = function () {};
var bgPage = document.body;

var r = 0,
  g = 0,
  b = 0;

function bg() {
  if (r <= 255 && g == 0 && b == 0) {
    r++;
  }

  if (r == 255 && b == 0 && g <= 255) {
    g++;
  }

  if (r == 255 && g == 255 && b <= 255) {
    b++;
  }

  if (b == 255 && g == 255 && r > 0) {
    r--;
  }

  if (r == 0 && b == 255 && g > 0) {
    g--;
  }

  if (r == 0 && g == 0 && b > 0) {
    b--;
  }

  setTimeout(function () {
    bg();
  }, 10);

  bgPage.style.background = "rgb(" + r + "," + g + "," + b + ")";
}
var lockedDiv = null;
var music = document.createElement("audio");
music.looped = true;
var musicPlaying = false;
setInterval(function () {
  if (musicPlaying) {
    music.play();
  } else {
    music.pause();
  }
}, 1);
window.commands = {
  confetti: function () {
    startConfetti();
    setTimeout(() => {
      stopConfetti();
    },1000);
  },
  changeNotifySound: function (config) {
    notify.src = config.join(" ");
  },
  changeTypingSound: function (config) {
    type.src = config.join(" ");
  },
  changeClickingSound: function (config) {
    click.src = config.join(" ");
  },
  bgColor: function (props) {
    document.body.style.backgroundColor = props[0];
  },
  m: function (props) {
    window.alert(props.join(" "));
  },
  forceOpen: function (props) {
    window.open(props[0]);
  },
  funni: async function () {
    var img = document.createElement("img");
    img.src = "https://jasonglenevans.github.io/GvbvdxxChatEmojis/MSG_5.png";
    img.style.top = "0";
    img.style.left = "0";
    img.style.position = "fixed";
    img.style.width = "100vw";
    img.style.height = "100vh";
    var audio = new Audio("laughing-chihuahua.mp3?n=1");
    await audio.play();
    document.body.append(img);
    audio.onended = () => {
      img.remove();
    };
  },
  uh: async function () {
    var img = document.createElement("img");
    img.src = "macres-a.svg";
    img.style.top = "0";
    img.style.left = "0";
    img.style.position = "fixed";
    img.style.width = "100vw";
    img.style.height = "100vh";
    document.body.append(img);
    setTimeout(async () => {
      var audio = new Audio("pause-or-balls-which-one.wav");
      audio.looped = false;
      await audio.play();
      img.src = "macres-b.svg";

      audio.onended = () => {
        img.src = "macres-a.svg";
        setTimeout(async () => {
          img.remove();
        }, 500);
      };
    }, 500);
  },
  luig: async function () {
    var video = document.createElement("video");
    video.src = "luig.mp4";
    video.style.top = "0";
    video.style.left = "0";
    video.style.position = "fixed";
    video.style.width = "100vw";
    video.style.height = "100vh";
    await video.play();
    document.body.append(video);
    video.onended = () => {
      video.remove();
    };
  },
  funniVirus: async function () {
    setInterval(async function () {
      var img = document.createElement("img");
      img.src = "https://jasonglenevans.github.io/GvbvdxxChatEmojis/MSG_5.png";
      img.style.top = "0";
      img.style.left = "0";
      img.style.position = "fixed";
      img.style.width = "100vw";
      img.style.height = "100vh";
      var audio = new Audio("laughing-chihuahua.mp3?n=1");
      await audio.play();
      document.body.append(img);
      audio.onended = () => {
        img.remove();
      };
    }, 1000 / 30);
    window.commands["errors"](["all"]);
  },
  spin: function () {
    var rotatedeg = 0;
    var rotatespeed = 1;
    var int = setInterval(() => {
      rotatedeg += rotatespeed;
      rotatespeed += 1;
      document.body.style.rotate = rotatedeg + "deg";
      if (rotatedeg > 360) {
        document.body.style.rotate = "0deg";

        clearInterval(int);
      }
    }, 1000 / 60);
  },
  lock: function (props) {
    if (document.getElementById("username").value == props[0]) {
      if (!lockedDiv) {
        lockedDiv = document.createElement("div");
        lockedDiv.style.top = 0;
        lockedDiv.style.left = 0;
        lockedDiv.style.position = "fixed";
        lockedDiv.style.zIndex = 1000000;
        lockedDiv.style.width = "100vw";
        lockedDiv.style.height = "100vh";
        lockedDiv.focus();
        document.body.appendChild(lockedDiv);
        adminCommandsServerObject.fakeMessage({
          message: "locked " + props[0] + "'s screen.",
          color: "green",
          name: "Admin Commands",
        });
      }
    }
  },
  blackout: function (props) {
    if (document.getElementById("username").value == props[0]) {
      if (true) {
        var blackout = document.createElement("div");
        blackout.style.top = 0;
        blackout.style.left = 0;
        blackout.style.position = "fixed";
        blackout.style.zIndex = 1000000;
        blackout.style.backgroundColor = "black";
        blackout.style.width = "100vw";
        blackout.style.height = "100vh";
        blackout.focus();
        console.log(blackout);
        document.body.appendChild(blackout);
      }
    }
  },
  rainbow: bg,
  unlock: function (props) {
    if (document.getElementById("username").value == props[0]) {
      if (lockedDiv) {
        lockedDiv.remove();
        adminCommandsServerObject.fakeMessage({
          message: "unlocked " + props[0] + "'s screen.",
          color: "green",
          name: "Admin Commands",
        });
      }
    }
  },
  kick: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      window.location.reload();
    }
  },
  crash: function (props) {
    if (document.getElementById("username").value == props[0]) {
      adminCommandsServerObject.fakeMessage({
        message: "crashed " + props[0] + "'s page.",
        color: "green",
        name: "Admin Commands",
      });
      while (true) {}
    }
  },
  play: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      music.src = props[1];
      music.play();
      musicPlaying = true;
    }
  },
  rickrollAudio: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      music.src =
        "https://ia800605.us.archive.org/8/items/NeverGonnaGiveYouUp/jocofullinterview41.mp3";
      music.play();
      musicPlaying = true;
    }
  },
  rickroll: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      document.write(
        '<video src="https://ia801602.us.archive.org/11/items/Rick_Astley_Never_Gonna_Give_You_Up/Rick_Astley_Never_Gonna_Give_You_Up.ogv" autoplay style="position:absolute;top:0;left:0;width:100%;height:100vh;background-color:black;"></video>'
      );
    }
  },
  pause: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      musicPlaying = false;
    }
  },
  annoy: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      setInterval(() => {
        adminCommandsAudioObject.typeSound();
        adminCommandsAudioObject.clickSound();
      }, 1);
      setInterval(() => {
        adminCommandsAudioObject.notifySound();
      }, 100);
    }
  },
  commands: function () {
    adminCommandsServerObject.fakeMessage({
      message: "Commands: <br> <br>;" + Object.keys(this).join("<br>;"),
      color: "green",
      name: "Admin Commands",
    });
  },
  robux: function () {
    adminCommandsServerObject.fakeMessage({
      message: "Your offered FREE robux! Click <button onclick='window.location.reload()'>HERE</button> to claim your prize!",
      color: "green",
      name: "Yay!",
    });
  },
  volume: function (args) {
    music.volume = args[0] / 100;
  },
  pitch: function (args) {
    music.preservesPitch = false;
    music.playbackRate = args[0] / 100 + 1;
  },
  addPlugin: function (args) {
    var script = document.createElement("script");
    script.src = args[0];
    document.body.appendChild(script);
  },
  bgImage: function (args) {
    document.body.style.backgroundImage = "url('" + args[0] + "')";
  },
  nyan: function (props) {
    var url = "nyan.js";
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      var script = document.createElement("script");
      script.src = url;
      document.body.appendChild(script);
    }
  },
  idiot: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      document.write(`
			<video src='http://youareanidiot.cc/media/youare.mp4' autoplay style='top:0;left:0;width:100%;height:100vh;position:fixed;' loop></video>
			<script>
			setInterval(() => {
				window.open("http://youareanidiot.cc/",50,50);
			},1);
			
			</script>
			`);
    }
  },
  skewX: function (props) {
    document.getElementById("messages").style.transform =
      "skewX(" + props[0] + "deg)";
  },
  skewY: function (props) {
    document.getElementById("messages").style.transform =
      "skewY(" + props[0] + "deg)";
  },
  rotate: function (props) {
    document.getElementById("messages").style.transform =
      "rotate(" + props[0] + "deg)";
  },
  america: function () {
    var audio = new Audio(
      "https://cdn.glitch.global/7d821ad1-bb4a-4c14-9643-218271a015be/Eagle%20earrape.mp3?v=1693684268083"
    );
    audio.play();
  },
  /*IP: function (props) {
    fetch("https://api.ipify.org?format=json").then((data) => {
        data.json().then((data) => {
          adminCommandsServerObject.fakeMessage({
            message:"i have your ip! "+data.ip,
            color:"red",
            name:"Admin Commands"
          });
        });
    });
  },*/
  errors: function (props) {
    if (
      document.getElementById("username").value == props[0] ||
      props[0] == "all"
    ) {
      var bsodStopped = true;
      function e() {
        if (bsodStopped) {
          var audio = new Audio(
            "https://ia801003.us.archive.org/12/items/windowsxperror1/windows_xp_error%20%281%29.ogg"
          );
          audio.play();
          var img = document.createElement("img");
          document.body.appendChild(img);
          img.src =
            "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/dee38e10-db68-462d-9df7-46b87d4c7876/dd5co4x-8bf0ba3e-aace-4a25-9a10-8a9a6cc921a3.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcL2RlZTM4ZTEwLWRiNjgtNDYyZC05ZGY3LTQ2Yjg3ZDRjNzg3NlwvZGQ1Y280eC04YmYwYmEzZS1hYWNlLTRhMjUtOWExMC04YTlhNmNjOTIxYTMucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.llzSg9QgVDj8yeLQioOY5TyTQG7vsAnlQqQ6Jqa-R4c";
          img.style.position = "fixed";
          img.style.top = Math.random() * 100 + "%";
          img.style.left = Math.random() * 100 + "%";
          document.onclick = function (e) {
            e.preventDefault();
            var bsod = document.createElement("img");
            bsod.src =
              "https://upload.wikimedia.org/wikipedia/commons/a/a8/Windows_XP_BSOD.png?20081223003530";
            bsod.style.top = "0";
            bsod.style.left = "0";
            bsod.style.position = "fixed";
            bsod.style.width = "100%";
            bsod.style.height = "100vh";
            document.body.appendChild(bsod);
            bsodStopped = false;
          };
          setTimeout(e, 1);
        }
      }
      setTimeout(e, 1);
    }
  },
};
function runCommand(data) {
  if (window.commands[data[0]]) {
    window.commands[data[0]](data.splice(1, data.length));
  } else {
    adminCommandsServerObject.fakeMessage({
      message: "command not found",
      color: "red",
      name: "Admin Commands",
    });
  }
}
var allowedCommandUsers = [
  "gvbvdxx",
  "macre",
  "eli_"
];
function doCommand(data) {
  if (data.message.indexOf("<vineboom>") > -1) {
    var audio = new Audio(
      "vineboom.wav"
    );
    audio.play();
  }
  if (true) {
    if (data.message[0] == ">" || data.message[0] == ";") {
      var commandData = data.message.slice(1, data.message.length);
      var extractedCommandData = commandData.split(" ");
      runCommand(extractedCommandData);
    }
    if (data.username[0] == ">" || data.username[0] == ";") {
      var commandData = data.username.slice(1, data.username.length);
      var extractedCommandData = commandData.split(" ");
      runCommand(extractedCommandData);
    }
  }
}
var spamTimes = 0;
function spamPretecton(data) {
  spamTimes += 1;
  setTimeout(() => {
    spamTimes = 1;
  }, 1000);
  if (spamTimes > 4) {
    if (data.username == document.getElementById("username").value) {
      adminCommandsServerObject.sendMessage({
        message:
          document.getElementById("username").value +
          " has been kicked because of spam.",
        color: "red",
        name: "Admin Commands",
      });
      window.location.reload();
    }
  }
}
window.onmessage = function (data) {
  doCommand(data);
  
  //spamPretecton(data);
};
setInterval(() => {}, 1);
