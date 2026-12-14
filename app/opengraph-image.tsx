import { ImageResponse } from "next/og";

export const alt = "IBD Lab | Information Based Design";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// 흰색 IBD 로고 (public/logo.svg와 같은 모양, fill만 흰색)
const LOGO = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMzcuNjEgNzQuNDkiIGZpbGw9IiNmZmZmZmYiPjxwYXRoIGQ9Ik05NS4wNiw2Mi42NWMtNi41NywwLTExLjg5LTUuMzItMTEuODktMTEuODlzNS4zMi0xMS44OSwxMS44OS0xMS44OSwxMS44OSw1LjMyLDExLjg5LDExLjg5LTUuMzIsMTEuODktMTEuODksMTEuODlNNTMuODQsNjIuNjZjLTYuNTgsMC0xMS45MS01LjMzLTExLjkxLTExLjkxczUuMzMtMTEuOTEsMTEuOTEtMTEuOTEsMTEuOTEsNS4zMywxMS45MSwxMS45MS01LjMzLDExLjkxLTExLjkxLDExLjkxTTEzNi42OCw1Ni4wMWMtLjM3LjQ3LS41OSwyLjQ3LTEuMDYsMy40NS0zLjM2LDYuOTUtMTQuMDEsNS45My0xNi4zOS0xLjEzLTEuMjYtMy43NC45NS0xMy42NiwxLjQtMTguMS44Ni04LjYzLDEuNDItMTcuMzIsMi4xMi0yNS45Ny4zNi00LjM4LDIuODItMTMuMjItMy44Ny0xNC4xNi01LjQ4LS43Ny03LjI3LDMuMDItNy41Myw3LjhsLTIuMTIsMjMuNDZjLS45Ni4yNS0xLjI3LS41MS0xLjkzLS44NS0xMC4wNC01LjEyLTIxLjA4LTQuNjEtMjkuMjEsMy43Ni0uNzIuNzQtMy4wNCw0LjIxLTMuMzEsNC4zOC0uMjUuMTctLjUuMTYtLjc5LjEyLTQuODgtOS4wMS0xNS41NC0xMy4yNS0yNS41MS0xMS4wNS0xLjE1LjI1LTIuMzUuODYtMy4zOCwxLjEzLS4zMy4wOC0uNDEuMjMtLjY3LS4xNGwyLjUzLTIxLjg4Yy4xMS04LjQyLTExLjE0LTkuNDgtMTIuMTctLjc2LTEuOTMsMTYuMjctMi45NiwzMi43NS01LjA3LDQ5LjAxLS45LDYuOTUtNi4zOSwxMS43MS0xMy4yNiw3Ljk2LTMuOTctMi4xNy00LjczLTQuOTItNC41MS05LjI5LjM0LTYuOTksMi4xMi0xNC4zOCwyLjM3LTIxLjQ0LTEuNDgtNy4wNC0xMC43Ny02Ljc5LTExLjg0LjMxQzIuMiw0MC4xNS4yNSw0OC4xNC4wMSw1NS42Yy0uNzIsMjIuNjUsMjcuNTUsMjQuMjYsMzAuNDYsNC40OS4xMy0uOTEtLjE4LTEuOTYuNDMtMi43NSwxLjA2LDEuOTksMS43Myw0LjE1LDIuOTQsNi4wNyw0Ljg3LDcuNzMsMTQuNjYsMTIuNCwyMy43MSwxMC43Niw3LjE5LTEuMzEsMTIuOTgtNS4zOCwxNi44My0xMS41M2wyLjc3LDMuNThjMy4yMywzLjU5LDcuMjUsNi4xNCwxMS45Myw3LjQyLDguMDYsMi4yLDE1LjA2LS4xNCwyMS42MS00LjkxLDIuMzcsMiw0LjM1LDMuNjgsNy40NCw0LjQ5LDEwLjIyLDIuNjcsMTguODgtNC40MSwxOS40Ni0xNC43LjAzLS41NS4xMy0zLjg1LS45Mi0yLjUxIi8+PHBhdGggZD0iTTEwLjYyLDE5LjVjMy4yNiwwLDUuOTEtMi42NSw1LjkxLTUuOTFzLTIuNjUtNS45MS01LjkxLTUuOTEtNS45MSwyLjY1LTUuOTEsNS45MSwyLjY1LDUuOTEsNS45MSw1LjkxIi8+PC9zdmc+";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1a1a1a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} width={440} height={238} alt="" />
      </div>
    ),
    size,
  );
}
