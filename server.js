import express from "express";
import axios from "axios";

const app = express();

app.use(express.json({ strict: false }));
app.use(express.urlencoded({ extended: true }));

const CHANNEL_ID = "54b541db3760f1c464eaa2de8a6a357f";

app.post("/kakao", async (req, res) => {
  try {
    const utter = req.body?.userRequest?.utterance ?? "";

    const userMsg = utter.trim();

    if (userMsg === "/방송") {
      const result = await axios.get(
        `https://api.chzzk.naver.com/service/v1/channels/${CHANNEL_ID}`,
        {
          headers: {
            "User-Agent": "Mozilla/5.0"
          }
        }
      );

      const isLive = result.data.content.openLive;

      const message = isLive
        ? "현재 부산소마고 6기의 자랑 운로가 방송을 하고있습니다."
        : "현재 부산소마고 6기의 자랑 운로가 방송을 하고있지않습니다.";

      return res.json({
        version: "2.0",
        template: {
          outputs: [
            {
              simpleText: { text: message }
            }
          ]
        }
      });
    }


    return res.json({
      version: "2.0",
      template: {
        outputs: [
          {
            simpleText: { text: "사용 가능한 명령어: /방송" }
          }
        ]
      }
    });

  } catch (err) {
    console.error("오류 발생:", err);


    return res.json({
      version: "2.0",
      template: {
        outputs: [
          {
            simpleText: {
              text: "서버 오류가 발생했어요! 다시 시도해주세요 🙏"
            }
          }
        ]
      }
    });
  }
});

app.listen(3000, () => console.log("카카오봇 서버 실행중 : 3000"));
