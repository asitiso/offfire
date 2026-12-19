# 불 꺼진 골목
모바일 세로 화면용 조명 퍼즐입니다. 조명과 거울, 차양을 조작해 골목을 밝히고 이웃이 쉴 곳은 어둡게 남겨 두세요.

현재 소스: **v0.22, 14개 스테이지**.

## 실행
```sh
python3 alley-lights-prototype/tools/bundle.py
```
생성된 `AlleyLights-v0.22.html`을 브라우저에서 열면 인터넷 연결 없이 플레이할 수 있습니다. 또는 `alley-lights-prototype` 폴더에서 로컬 웹 서버를 열어 소스를 실행할 수 있습니다.

## 테스트
```sh
cd alley-lights-prototype
node --experimental-vm-modules --test tests/*.test.mjs
```

[소스와 아트 제작 안내](alley-lights-prototype/README.md)
