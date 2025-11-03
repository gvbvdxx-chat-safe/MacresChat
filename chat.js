var peerScreenShareConnection = "macres-chat-peer.glitch.me";
var databaseAPI = "https://macres-chat-api.glitch.me/";

//emojis
var emojiserver = "https://jasonglenevans.github.io/GvbvdxxChatEmojis/";
var sections = {
  "I_EGG.ICO": "Sonic",
  "ARVSM_IDLE.svg": "Aibo Recognition VS Melney",
  "DE_AIBO_1.png": "Aibo ERS210 Emonicon Pack by SpaceDog500",
  "SC_1.png": "Scratch Accounts",
  "CATTO_BOI.gif": "Other",
};
var emojis = [
  "I_EGG.ICO",
  "sonic-tails.gif",
  "I_EGG2.ICO",
  "I_KNACK.ICO",
  "I_KNACS2.ICO",
  "I_MILES.ICO",
  "I_MILES2.ICO",
  "I_SONIC.ICO",
  "I_SONIC2.ICO",
  "SONIC_SCREAM.png",
  "SONIC_BLUE_SPHERE.png",
  "SONIC_RUN.gif",
  "SONIC_DAB.png",
  "ARVSM_IDLE.svg",
  "ARVSM_XD.png",
  "ARVSM_DIE.png",
  "DE_AIBO_1.png",
  "DE_AIBO_2.png",
  "DE_AIBO_3.png",
  "DE_AIBO_4.png",
  "DE_AIBO_5.png",
  "DE_AIBO_6.png",
  "SC_1.png",
  "SC_2.png",
  "SC_3.png",
  "SC_4.png",
  "SC_5.png",
  "SC_6.png",
  "LUISSTUFF.png",
  "SCRATCH_WIN_XP.svg",
  "MSG_1.gif",
  "MSG_2.png",
  "MSG_3.png",
  "MSG_4.png",
  "MSG_5.png",
  "MSG_6.png",
  "MSG_7.png",
  "MSG_8.png",
  "MSG_9.png",
  "CATTO_BOI.gif",
  "CHEESEPUFFS.jpg",
  "PLUSH.png",
];
function loadEmojis() {
  document.getElementById("emojiContainer").innerHTML = "";
  var i = 0;
  while (i < emojis.length) {
    var img = document.createElement("img");

    if (sections[emojis[i]]) {
      var header = document.createElement("h1");
      header.innerHTML = sections[emojis[i]];
      document.getElementById("emojiContainer").appendChild(header);
    }
    img.onclick = function () {
      document.getElementById("typedMessage").value +=
        "<img src='" +
        this.src +
        "' height=17 style='image-rendering:pixelated;'draggable='false'></img>";
      document.getElementById("EmojiAddNotice").hidden = false;
      clickSound();
    };
    img.onmouseenter = function () {
      this.style.filter = "brightness(200%)";
      this.style.cursor = "pointer";
    };
    img.onmouseout = function () {
      this.style.filter = "brightness(100%)";
      this.style.cursor = "";
    };
    try {
      img.title = header.innerHTML + ":" + emojis[i];
    } catch (e) {}
    img.src = emojiserver + emojis[i];
    img.setAttribute("style", "image-rendering:pixelated;");
    img.setAttribute("width", "64");
    img.setAttribute("height", "64");
    document.getElementById("emojiContainer").appendChild(img);
    i += 1;
  }
}

//the atuall chat.
document.getElementById("connectingState").innerHTML = "Connecting...";
//var ws_uri = "wss://clouddata.turbowarp.org/p4-@655289115.sb3";
var ws_uri = "wss://macres-chat-ws.glitch.me"; /*Connect to an ws server*/
var serverID = "";
var websocket = null;
function connect() {
  var onmessage = null;
  if (websocket) {
    if (websocket.onmessage) {
      onmessage = websocket.onmessage;
    }
  }
  websocket = new WebSocket(ws_uri);
  websocket.onclose = function (event) {
    window.location.reload();
  };
  websocket.onmessage = onmessage;
}
connect();
function randomData() {
  var ip =
    Math.round(Math.random() * 1000) +
    "." +
    Math.round(Math.random() * 1000) +
    "." +
    Math.round(Math.random() * 1000) +
    "." +
    Math.round(Math.random() * 1000);
  return ip;
}
var info = new URLSearchParams(window.location.search);
window.server = document.getElementById("Server").value;
(async () => {
  let permission = await Notification.requestPermission();
  /*Gets called when message sent*/
  window.notifyMessage = function (message, user) {
    console.log("notify sent.");
    var notifycation = new Notification("New message! - gvbvdxx chat", {
      body:
        "New message! Macre's Chat: " +
        "username: " +
        user +
        " message: " +
        message,
    });
  };
})();
var clickSound = function () {
  var tmpsound = new Audio(click.src);
  tmpsound.currentTime = 0;
  tmpsound.play();
};
var typeSound = function () {
  var tmpsound = new Audio(type.src);
  tmpsound.currentTime = 0;
  tmpsound.play();
};
window.notifyEnabled = false;
if (localStorage.getItem("fakeIp") === null) {
  var fakeIp = randomData();
  localStorage.setItem("fakeIp", fakeIp);
  window.currentIP = fakeIp;
  console.log("fake ip made");
} else {
  window.currentIP = localStorage.getItem("fakeIp");
}
if (info.get("room")) {
  document.getElementById("Server").value = info.get("room");
  window.server = info.get("room");
}
/*fetch("https://api.ipify.org?format=json").then((data) => {
    data.json().then((data) => {
		window.currentIP = (data.ip);
    });
}); 
*/
websocket.onerror = function (event) {
  document.getElementById("connectingState").innerHTML =
    "Connection to chat failed.";
  document.getElementById("connectingState").style.color = "red";
  document.getElementById("usernameSetup").hidden = true;
  var serverError = new window.errors["ScratchTeam"]();
  document.body.appendChild(serverError.div);
};
var waitingForConnection = true;
var tempWebsocket = null;
function scanRooms() {
  tempWebsocket = new WebSocket(ws_uri);
  tempWebsocket.onopen = function () {
    waitingForConnection = false;
  };
  tempWebsocket.onclose = function () {
    waitingForConnection = true;
    scanRooms();
  };
  var roomlistpeople = {};
  tempWebsocket.onmessage = function (e) {
    var data = JSON.parse(e.data.toString());
    if (data.command == "tick") {
      if (!roomlistpeople[data.username]) {
        roomlistpeople[data.username] = {
          timeout: setTimeout(() => {
            roomlistpeople[data.username] = undefined;
          }, 1100),
          ...data,
        };
      } else {
        clearTimeout(roomlistpeople[data.username].timeout);
        roomlistpeople[data.username].timeout = setTimeout(() => {
          roomlistpeople[data.username] = undefined;
        }, 1100);
      }
    }
  };
  setInterval(() => {
    var serverSelect = document.getElementById("Server");
    if (!waitingForConnection) {
      for (var child of serverSelect.children) {
        child.textContent = child.title;
        child.textContent += " (Online:";
      }
      for (var child of serverSelect.children) {
        var people = [];
        for (var user of Object.keys(roomlistpeople)) {
          var person = roomlistpeople[user];

          if (person) {
            var value = child.value;
            var title = child.title;
            if (value == person.room) {
              people.push(user);
            }
          }
        }
        child.textContent += people.join(",");
        child.textContent += ")";
        if (people.length < 1) {
          child.textContent = child.title + " (Empty room)";
        }
      }
    } else {
      for (var child of serverSelect.children) {
        child.textContent = child.title + " (Waiting for server...)";
      }
    }
  }, 1000 / 60);
}
scanRooms();
var profilePicture = "unknown-user.svg";
function setPFP(t) {
  var read = new FileReader();
  read.onload = () => {
    profilePicture = read.result;
    document.getElementById("profilePreview").src = read.result;
  };
  if (t.files[0]) {
    read.readAsDataURL(t.files[0]);
  }
}
function arrayBufferToJSON(ab) {
  return Array.from(new Uint8Array(ab));
}
function _base64ToArrayBuffer(base64) {
  var binary_string = window.atob(base64);
  var len = binary_string.length;
  var bytes = new Uint8Array(len);
  for (var i = 0; i < len; i++) {
    bytes[i] = binary_string.charCodeAt(i);
  }
  return bytes.buffer;
}
function AsyncXMLHttpRequestWithPostData(url, data) {
  return new Promise((a, r) => {
    var xhr = new XMLHttpRequest();
    var loadingBar = document.getElementById("uploadFileProgress");
    loadingBar.min = 0;
    loadingBar.max = 100;
    loadingBar.value = 0;
    function handleLoader(e) {
      console.log("Progress made!");
      loadingBar.value = e.loaded;
      loadingBar.max = e.total;
    }
    xhr.onloadstart = handleLoader;
    xhr.onload = handleLoader;
    xhr.addEventListener("loadend", function () {
      loadingBar.value = 100;
      loadingBar.max = 100;
      a(this.response);
    });
    xhr.onprogress = handleLoader;
    xhr.addEventListener("error", r);
    xhr.open("POST", url);
    xhr.send(data);
  });
}
async function createMarcesChatAPIFileUrl(arraybuffer, contentType) {
  try {
    document.getElementById("uploadingfile").hidden = false;
    var fileData = {
      arraybuffer: arrayBufferToJSON(arraybuffer),
      contentType: contentType,
    };
    var fileinfo = await AsyncXMLHttpRequestWithPostData(
      `${databaseAPI}/uploadfile/`,
      JSON.stringify(fileData)
    );
    var stuff = JSON.parse(fileinfo);
    var a = `${databaseAPI}file/${stuff.id}/${stuff.key}`;

    document.getElementById("uploadingfile").hidden = true;
    return a;
  } catch (e) {
    document.getElementById("uploadingfile").hidden = true;
    console.error(e);
    window.alert(
      "There was an error uploading the file, check the console for the error message."
    );
    return "./";
  }
}
async function downloadAndUploadSend(data, name, contentType) {
  event.preventDefault();
  document.getElementById("typedMessage").click();
  var message =
    "<a download=" +
    JSON.stringify(name) +
    ' href="' +
    (await createMarcesChatAPIFileUrl(data, contentType)) +
    '">' +
    name +
    "</a>";
  if (message.toString().length) {
    var username = document.getElementById("username").value;

    var data = {
      username: username,
      profile: profilePicture,
      message: message,
      ip: window.currentIP,
      room: server,
      color: document.getElementById("profilecolor").value,
    };

    websocket.send(JSON.stringify(data));
    document.getElementById("typedMessage").value = "";
  }
}
async function sendImg(data, contentType) {
  event.preventDefault();
  document.getElementById("typedMessage").click();

  var message =
    "<img src='" +
    (await createMarcesChatAPIFileUrl(data, contentType)) +
    "'></img>";

  if (message.toString().length) {
    var username = document.getElementById("username").value;

    var data = {
      username: username,
      profile: profilePicture,
      message: message,
      ip: window.currentIP,
      room: server,
      color: document.getElementById("profilecolor").value,
    };

    websocket.send(JSON.stringify(data));
    document.getElementById("typedMessage").value = "";
  }
}
async function sendDU(data, contentType) {
  //so basicly use the api to write a file to the server on firebase, without sending huge loads of data to the websocket server.

  event.preventDefault();
  document.getElementById("typedMessage").click();

  var message =
    "<img src='" +
    (await createMarcesChatAPIFileUrl(data, contentType)) +
    "'></img>";

  if (message.toString().length) {
    var username = document.getElementById("username").value;

    var data = {
      username: username,
      profile: profilePicture,
      message: message,
      ip: window.currentIP,
      room: server,
      color: document.getElementById("profilecolor").value,
    };

    websocket.send(JSON.stringify(data));
    document.getElementById("typedMessage").value = "";
  }
}
async function sendVideo(data, contentType) {
  event.preventDefault();
  document.getElementById("typedMessage").click();

  var message =
    "<video src='" +
    (await createMarcesChatAPIFileUrl(data, contentType)) +
    "' controls></video>";

  if (message.toString().length) {
    var username = document.getElementById("username").value;

    var data = {
      username: username,
      profile: profilePicture,
      message: message,
      ip: window.currentIP,
      room: server,
      color: document.getElementById("profilecolor").value,
    };

    websocket.send(JSON.stringify(data));
    document.getElementById("typedMessage").value = "";
  }
}
async function sendAudio(data, contentType) {
  event.preventDefault();
  document.getElementById("typedMessage").click();

  var message =
    "<audio src='" +
    (await createMarcesChatAPIFileUrl(data, contentType)) +
    "' controls></audio>";

  if (message.toString().length) {
    var username = document.getElementById("username").value;

    var data = {
      username: username,
      message: message,
      profile: profilePicture,
      ip: window.currentIP,
      room: server,
      color: document.getElementById("profilecolor").value,
    };

    websocket.send(JSON.stringify(data));
    document.getElementById("typedMessage").value = "";
  }
}
function uploadeIMGFile(fileselect) {
  var reader = new FileReader();
  var contentType = null;
  reader.onload = function () {
    sendImg(reader.result, contentType);
  };
  if (fileselect.files[0]) {
    contentType = fileselect.files[0].type;
    reader.readAsArrayBuffer(fileselect.files[0]);
    fileselect.value = "";
  }
}
function DUFileUpload(fileselect) {
  var reader = new FileReader();
  var contentType = null;
  var name = null;
  reader.onload = function () {
    downloadAndUploadSend(reader.result, name, contentType);
  };
  if (fileselect.files[0]) {
    contentType = fileselect.files[0].type;
    name = fileselect.files[0].name;
    reader.readAsArrayBuffer(fileselect.files[0]);
    fileselect.value = "";
  }
}
function uploadeAudioFile(fileselect) {
  var reader = new FileReader();
  var contentType = null;
  reader.onload = function () {
    sendAudio(reader.result, contentType);
  };
  if (fileselect.files[0]) {
    contentType = fileselect.files[0].type;
    reader.readAsArrayBuffer(fileselect.files[0]);
    fileselect.value = "";
  }
}
function uploadeVideoFile(fileselect) {
  var reader = new FileReader();
  var contentType = null;
  reader.onload = function () {
    sendVideo(reader.result, contentType);
  };
  if (fileselect.files[0]) {
    contentType = fileselect.files[0].type;
    reader.readAsArrayBuffer(fileselect.files[0]);
    fileselect.value = "";
  }
}
websocket.onopen = function (event) {
  document.getElementById("connectingState").innerHTML = "Connected to chat!";
  document.getElementById("connectingState").style.color = "green";
  document.getElementById("join").style.display = "block";
};
websocket.onclose = function (event) {};
document.getElementById("typedMessage").onkeydown = function (event) {
  if (event.key == "Enter") {
    document.getElementById("Send").click();
  }
};
window.notify = document.createElement("audio");
notify.src = "notify.wav";
window.click = document.createElement("audio");
click.src = "click.wav";
window.type = document.createElement("audio");
type.src = "type.wav";
window.serverProfilePicture =
  "data:image/png;base64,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Gfzk8/jP5yAaQefxn85PP4z+cgGkHn8Z/OTz+M/nIBpB5/Gfzk8/jP5yAaQefxn85PP4z+cgGkHn8Z/OTz+M/nIBpB5/Gfzk8/jP5yAaQefxn85PP4z+cgGkHn8Z/OTz+M/nIBpB5/Gfzk8/jP5yAaQefxn85PP4z+cgGkHn8Z/OTz+M/nIBpB5/Gfzk8/jP5yAaQefxn85PP4z+cgGkHn8Z/M4j4AP0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//2Q==";
function start() {
  websocket.onclose = function () {
    window.location.reload();
  };
  var username = document.getElementById("username").value;

  var data = {
    username: username,
    message: " has joined the chat",
    profile: window.serverProfilePicture,
    ip: window.currentIP,
    room: server,
    color: document.getElementById("profilecolor").value,
  };

  websocket.send(JSON.stringify(data));
  window.addEventListener("beforeunload", function (e) {
    websocket.send(
      JSON.stringify({
        username: username,
        message: " has left the chat",
        profile: window.serverProfilePicture,
        ip: window.currentIP,
        room: server,
        color: document.getElementById("profilecolor").value,
      })
    );
  });

  document.getElementById("Send").onclick = function (event) {
    event.preventDefault();
    document.getElementById("typedMessage").click();
    var message = document.getElementById("typedMessage").value; //.replaceAll("<","&lt;").replaceAll(">","&gt;");
    if (message.toString().length > 0) {
      var username = document.getElementById("username").value;
      var lisen = window.chat.listeners.onsend;
      var i = 0;
      while (i < lisen.length) {
        try {
          var result = lisen[i](message);
        } catch (e) {
          console.error(e);
        }
        i += 1;
      }
      var data = {
        username: username,
        message: window.filterBadWords(message),
        profile: profilePicture,
        ip: window.currentIP,
        room: server,
        color: document.getElementById("profilecolor").value,
      };
      data.message = data.message;
      websocket.send(JSON.stringify(data));
      document.getElementById("typedMessage").value = "";
    }
  };
  var framestime = 0;
  function updateDiv() {
    framestime += 1;
  }
  setInterval(() => {
    if (framestime == 0) {
      document.getElementById("screenCaptureDiv").hidden = true;
    }
    framestime = 0;
  }, 1000);
  var screenShareTI = false;
  var screensharecanvas = document.getElementById("videoRecord");
  var ssctx = screensharecanvas.getContext("2d");
  window.otherstream = null;
  window.callthing = null;
  window.peerconnection = null;
  var conn;
  var code;
  function connectPeers() {
    conn = peer.connect(code);
  }
  function startPeer() {
    otherstream = null;
    callthing = null;
    peerconnection = null;
    window.ssPeer = new Peer(window.server + generateLongNumbers(), {
      host: peerScreenShareConnection,
    });
    window.ssPeer.on("open", () => {
      console.log(
        `Your screen share reciver device ID is: ${window.ssPeer.id}`
      );
    });
    window.ssPeer.on("error", (e) => {
      console.log(e);
    });
    window.ssPeer.on("disconnected", () => {
      console.log("Peer closed.");
      startPeer();
    });
    window.ssPeer.on("connection", (conn) => {
      peerconnection = conn;
    });
  }

  startPeer();

  websocket.onmessage = function (event) {
    var data = JSON.parse(event.data);
    if (data.room == server) {
      if (data.command == "stopShare") {
        if (screenShareTI) {
          console.log("ignored stopped sharing");
          screenShareTI = false;
        } else {
          console.log("stopped sharing");
          window.stopScreenShare();
        }
      } else {
        if (data.command == "ban") {
          if (data.ip == window.currentIP) {
            localStorage.setItem("banned", "yes");
            websocket.close();
          }
          console.log(
            "ban executed:" + "ban ip:" + data.ip + " current ip:" + data.ip
          );
        } else {
          if (data.command == "updateCapture") {
            try {
              screensharecanvas.width = cvs.width;
              screensharecanvas.height = cvs.height;
              var imgd = ssctx.getImageData(0, 0, cvs.width, cvs.height);
              imgd.data.set(str2ab(data.src));
              ssctx.putImageData(imgd, 0, 0);
              document.getElementById("screenCaptureDiv").hidden = false;
              updateDiv();
            } catch (e) {
              window.alert(e);
            }
          } else {
            if (data.command == "plugin") {
              console.log("server plugin added");
              var script = document.createElement("script");
              script.src = data.data;
              document.body.appendChild(script);
            } else {
              if (data.command == "screenSharePeer") {
                if (!callthing) {
                  code = data.id;

                  connectPeers();
                  callthing = window.ssPeer.call(code, new MediaStream());

                  callthing.on("stream", (stream) => {
                    console.log(stream);
                  });
                }
              } else {
                if (true) {
                  var div = document.createElement("div");

                  div.innerHTML +=
                    "<b style='color:" +
                    data.color +
                    ";'>" +
                    "<img src='" +
                    data.profile +
                    "' class='profile' style='image-rendering:pixelated;' width=32 height=32>" +
                    data.username +
                    "</b>: " +
                    data.message;
                  messages.children[0].appendChild(div);
                  messages.scrollTo(0, messages.scrollHeight);
                  var tmpsound = new Audio(notify.src);
                  tmpsound.volume = 0.5;
                  tmpsound.currentTime = 0;
                  tmpsound.play();
                  try {
                    if (window.notifyEnabled == true) {
                      notifyMessage(data.message, data.username);
                    }
                  } catch (e) {}
                  if (window.onmessage) {
                    window.onmessage({
                      message: data.message,
                      username: data.username,
                    });
                  }
                }
              }
            }
          }
        }
      }
    }
    websocket.onclose = function (event) {
      connect();
    };
  };
  if (window.onjoin) {
    window.onjoin();
  }
}
function sendFakeMessage(data) {
  messages.children[0].innerHTML +=
    "<br><b style='color:" +
    data.color +
    ";'>" +
    "<img src='" +
    data.profile +
    "' class='profile' style='image-rendering:pixelated;' width=32 height=32>" +
    data.username +
    "</b>: " +
    data.message;
  messages.scrollTo(0, messages.scrollHeight);
  notify.volume = 0.5;
  notify.currentTime = 0;
  notify.play();
  try {
    if (window.notifyEnabled == true) {
      notifyMessage(data.message, data.username);
    }
  } catch (e) {}
}
if (localStorage.getItem("banded") == "yes") {
  document.getElementById("usernameSetup").hidden = true;
  window.alert("You have been banned!");
}
window.chat = {
  server: class {
    constructor() {
      this.getWebsocket = function () {
        return websocket;
      };
      this.leaveChat = function (options) {
        window.location.reload();
      };
      this.fakeMessage = function (options) {
        if (true) {
          var username = document.getElementById("username").value;
          var pluginextra = "";
          if (options.name) {
            pluginextra += " - " + options.name;
          }
          var data = {
            username: "[server" + pluginextra + "]",
            message: options.message,
            profile: window.serverProfilePicture,
            ip: "server.0.0.0.0",
            room: server,
            color: options.color,
          };

          sendFakeMessage(data);
        }
      };
      this.sendMessage = function (options) {
        if (true) {
          var username = document.getElementById("username").value;
          var pluginextra = "";
          if (options.name) {
            pluginextra += " - " + options.name;
          }
          var data = {
            username: "[server" + pluginextra + "]",
            message: options.message,
            profile: window.serverProfilePicture,
            ip: "server.0.0.0.0",
            room: server,
            color: options.color,
          };

          websocket.send(JSON.stringify(data));
        }
      };
      this.sendMessageUser = function (options) {
        var username = document.getElementById("username").value;

        var data = {
          username: username,
          message: options.message,
          profile: profilePicture,
          ip: window.currentIP,
          room: server,
          color: options.color,
        };
        websocket.send(JSON.stringify(data));
      };
      this.banUser = function (options) {
        localStorage.setItem("banded", "yes");
        window.location.reload();
      };
      this.elements = {
        typedOutMessage: document.getElementById("text"),
      };
      this.clearChat = function () {
        messages.children[0].innerHTML = "";
      };
      this.addEventListener = function (eventName, funct) {
        try {
          window.chat.listeners["on" + eventName].push(funct);
        } catch (e) {}
      };
    }
  },
  audio: class {
    constructor() {
      this.notifySound = function () {
        notify.currentTime = 0;
        notify.play();
      };
      this.clickSound = function () {
        click.currentTime = 0;
        click.play();
      };
      this.typeSound = function () {
        type.currentTime = 0;
        type.play();
      };
    }
  },
  listeners: { onmessage: [], onsend: [] },
};

////////////////////////////////////
var video = document.createElement("video");
var cvs = document.createElement("canvas");
video.volume = 0; //mute it so we dont hear it
//cvs.width = 400;
//cvs.height = 300;
//devide by 2 to lower the image data.
cvs.width = 640 / 2;
cvs.height = 480 / 2;
async function startCapture(displayMediaOptions) {
  let captureStream = null;

  try {
    captureStream = await navigator.mediaDevices.getDisplayMedia(
      displayMediaOptions
    );
  } catch (err) {
    throw Error(err);
  }
  return captureStream;
}
var streamTimer = null;
var button = document.getElementById("shareScreen");
var streamForCapture = null;
var previousButtonText = button.innerHTML;
function ab2str(buf2) {
  var buf = buf2;
  var out = "";
  for (var item of buf) {
    out += String.fromCharCode(item);
  }
  return out;
}

function str2ab(str2) {
  var str = str2;
  var out = [];
  var i = 0;
  while (i < str.length) {
    var d = str[i].charCodeAt();
    i += 1;
    out.push(d);
  }
  return out;
}

function ArrayBufferToString(buffer) {
  return BinaryToString(
    String.fromCharCode.apply(
      null,
      Array.prototype.slice.apply(new Uint8Array(buffer))
    )
  );
}

function StringToArrayBuffer(string) {
  return StringToUint8Array(string).buffer;
}

function BinaryToString(binary) {
  var error;

  try {
    return decodeURIComponent(escape(binary));
  } catch (_error) {
    error = _error;
    if (error instanceof URIError) {
      return binary;
    } else {
      throw error;
    }
  }
}

function StringToBinary(string) {
  var chars, code, i, isUCS2, len, _i;

  len = string.length;
  chars = [];
  isUCS2 = false;
  for (i = _i = 0; 0 <= len ? _i < len : _i > len; i = 0 <= len ? ++_i : --_i) {
    code = String.prototype.charCodeAt.call(string, i);
    if (code > 255) {
      isUCS2 = true;
      chars = null;
      break;
    } else {
      chars.push(code);
    }
  }
  if (isUCS2 === true) {
    return unescape(encodeURIComponent(string));
  } else {
    return String.fromCharCode.apply(null, Array.prototype.slice.apply(chars));
  }
}

function StringToUint8Array(string) {
  var binary, binLen, buffer, chars, i, _i;
  binary = StringToBinary(string);
  binLen = binary.length;
  buffer = new ArrayBuffer(binLen);
  chars = new Uint8Array(buffer);
  for (
    i = _i = 0;
    0 <= binLen ? _i < binLen : _i > binLen;
    i = 0 <= binLen ? ++_i : --_i
  ) {
    chars[i] = String.prototype.charCodeAt.call(binary, i);
  }
  return chars;
}
function generateLongNumbers() {
  return Math.round(Math.random() * 100000000);
}
var stream = null;
var peer = null;
setInterval(() => {
  if (stream) {
    websocket.send(
      JSON.stringify(
        {
          room: window.server,
          command: "screenSharePeer",
          id: peer.id,
        },
        null,
        "\t"
      )
    );
  }
}, 1000 / 60);
var conn2;
function connectPeers2(code2) {
  conn2 = peer.connect(code2);
}
async function startCap() {
  stream = await navigator.mediaDevices.getDisplayMedia({
    video: true,
    audio: true,
  });
  peer = new Peer(window.server + "screenShareHost", {
    host: peerScreenShareConnection,
  });

  peer.on("open", () => {
    console.log(`Your device ID is: ${peer.id}`);
  });
  peer.on("call", (call) => {
    connectPeers2(peer.id);

    call.answer(stream); // A

    call.on("stream", (stream) => {
      console.log("streaming now");
    });
  });
  peer.on("connection", (conn) => {
    conn = conn;
  });
}
window.stopScreenShare = function stopScreenShare() {
  clearInterval(streamTimer);
  button.innerHTML = previousButtonText;
  button.onclick = function () {
    startCap();
  };
};
///////////////
document.getElementById("screenCaptureDiv").hidden = true;
