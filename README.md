# MDAC Autofill

말레이시아 디지털 입국카드(MDAC)의 반복 작성을 돕는 **무료 자동 입력 매크로**입니다. 데스크톱 Chrome의 북마크에 저장하는 북마클릿 방식으로, 자주 쓰는 여권·연락처·숙소 정보를 저장하고 다시 채웁니다. 확장 프로그램 설치나 회원가입이 필요하지 않습니다.

**자동 입력을 위해 저장한 정보는 본인 컴퓨터의 Chrome 안에만 보관됩니다.** 이 도구는 개인정보를 개발자에게 보내거나 별도 서버에 저장하지 않습니다. 저장한 정보는 Chrome에서 해당 사이트의 데이터를 지워 삭제할 수 있습니다.

A free autofill macro for the Malaysia Digital Arrival Card (MDAC), delivered as a desktop Chrome bookmarklet. Save and reuse your usual passport, contact and accommodation details without an extension or account.

**Details saved for autofill stay in Chrome on your own computer.** This tool does not send your personal information to its developer or store it on a separate server. You can delete saved details by clearing the site's data in Chrome.

[한국어 설치·사용법](https://solpop-arch.github.io/mdac-autofill/) · [English installation guide](https://solpop-arch.github.io/mdac-autofill/en/) · [공식 등록 페이지 / Official registration form](https://imigresen-online.imi.gov.my/mdac/main?registerMain)

말레이시아 정부의 공식 서비스가 아닌 개인 프로젝트입니다. 기본 정보의 자동 입력을 도우며, 입국일·출국일·편명 입력, 캡차와 최종 제출은 사용자가 직접 진행합니다.

This is an independent project, not an official Malaysian government service. You enter travel dates and your flight number, complete the captcha, and review and submit the application yourself.

## 설치 및 사용

1. 설치 페이지에서 **MDAC 채우기** 버튼을 북마크바로 끌어다 놓습니다. 끌어 놓기가 안 되면 **북마크 주소 복사**를 누르고 새 북마크의 URL 칸에 붙여넣습니다.
2. 공식 등록 페이지에서 처음 한 번은 기본 정보를 직접 입력합니다. 북마크를 누르고 확인하면 입력한 정보가 저장됩니다.
3. 다음부터는 등록 페이지에서 북마크를 누르고 확인하면 저장한 정보가 채워집니다.
4. 입국일·출국일·편명은 매번 직접 입력합니다. 내용을 확인한 뒤 캡차를 풀고 제출합니다.

등록 페이지가 아닌 웹페이지에서 북마크를 누르면 등록 페이지로 이동할지 묻습니다. 확인을 누르고 등록 페이지가 열린 뒤 북마크를 한 번 더 눌러야 저장이나 자동 입력이 시작됩니다. 새 탭 화면에서는 작동하지 않습니다. 이동할지 묻지 않고 "공식 등록 페이지에서만 작동합니다"라고만 뜨면 예전 북마크이므로 지우고 다시 설치합니다.

저장한 정보를 바꾸려면 폼에 저장할 정보를 모두 채우거나 수정하고 북마크를 누른 뒤 **취소 → 확인**을 선택합니다. 기존 저장 정보 전체가 현재 폼의 값으로 교체됩니다. 같은 Chrome 프로필에는 한 사람의 정보만 저장하며, 기기 간 동기화는 제공하지 않습니다.

## Install and use

1. On the English install page, drag **Fill MDAC** to your bookmarks bar. If dragging does not work, click **Copy bookmark URL** and paste it into a new bookmark’s URL field.
2. On your first visit to the official registration form, enter your usual details by hand. Click the bookmark and confirm to save them.
3. On later visits, click the bookmark and confirm to fill the form with your saved details.
4. Enter arrival/departure dates and your flight number each time. Review the form, complete the captcha, and submit it yourself.

If you click the bookmark on a web page other than the registration form, it asks whether to take you there. Choose OK, then click the bookmark once more after the form opens to save or fill your details. It does not work on the New Tab page. If you only see "Only works on the official MDAC registration page" without being asked, your bookmark is an old version: delete it and install it again.

To update saved details, fill in or edit all the details you want to save, click the bookmark, then choose **Cancel → OK**. This replaces the entire saved set with the current form values. One person's details are stored per Chrome profile, with no device synchronization.

## 개인정보 / Privacy

저장한 정보는 Chrome의 공식 MDAC 사이트(`imigresen-online.imi.gov.my`) 저장소(localStorage)에 남습니다. 이 도구의 별도 서버로 개인정보를 수집하거나 전송하지 않습니다. 자동 입력 중 공식 폼이 선택지를 불러올 수 있으며, 신청서를 제출하면 입력한 정보는 공식 MDAC 사이트로 전송됩니다. 북마클릿의 저장과 자동 입력은 공식 MDAC 도메인의 등록 폼에서만 작동하며, 다른 페이지에서는 등록 페이지로 이동할지만 묻습니다.

저장한 정보를 삭제하려면 해당 도메인의 Chrome 사이트 데이터를 지우세요. 해당 사이트의 다른 데이터도 함께 지워질 수 있습니다. 북마크 삭제만으로는 저장된 개인정보가 지워지지 않습니다. 개인정보가 브라우저에 남으므로 본인만 사용하는 기기에서 이용해 주세요.

Saved details stay in Chrome’s localStorage for the official MDAC site (`imigresen-online.imi.gov.my`). This tool does not collect or send personal information to a separate server. The official form may load options during autofill, and submitting the application sends its contents to the official MDAC site. The bookmarklet saves and fills details only on that site's registration form. On other pages, it only asks whether to take you there.

Clear Chrome's site data for that domain to delete saved details; other data stored by the site may also be removed. Deleting the bookmark alone does not erase your saved personal information. Use a device you do not share with others.

## 검증 및 제한 / Testing and limitations

공식 사이트의 방화벽이 헤드리스 브라우저를 차단하여, 내려받은 페이지와 모의 서버 응답으로 테스트했습니다. 폼이 바뀌어 저장한 선택지를 찾지 못하면 해당 칸을 알려 줍니다. 캡차 해결과 제출은 사용자가 직접 합니다.

The official site’s firewall blocked headless browser access, so testing used a downloaded page and simulated server responses. If a saved option is unavailable after the form changes, the bookmarklet reports the affected field. You complete the captcha and submit the form yourself.

## 페이지 구성 및 검색 노출 관리

- `index.html`: 한국어 설치·사용 안내. MDAC 매크로, 말레이시아 입국카드 자동 입력에 관한 설명과 FAQ를 포함합니다.
- `en/index.html`: 영어 설치·사용 안내. 각 언어의 canonical과 상호 hreflang 링크를 지정합니다.
- `assets/bookmarklet.js`: 두 페이지에서 공유하는 북마클릿과 설치 버튼 동작입니다. 설치한 북마크에는 실행 코드가 직접 들어가므로, 공식 폼에서 실행할 때 이 저장소의 스크립트를 내려받지 않습니다.
- `assets/style.css`: 공통 스타일입니다. 사이트는 빌드 과정 없이 정적 파일로 배포합니다.
- `assets/social-preview.png`: 링크 공유용 1200×630 미리보기 이미지입니다. 원본은 같은 폴더의 `social-preview.svg`입니다.
- `sitemap.xml`: 두 언어의 공개 페이지를 포함합니다.

배포 후에는 다음을 확인합니다.

1. 두 언어의 페이지와 공통 파일, `sitemap.xml`이 모두 HTTP 200으로 응답하는지 확인합니다.
2. [Google Search Console](https://search.google.com/search-console)에 `https://solpop-arch.github.io/mdac-autofill/` URL 접두어 속성을 추가하고 소유권을 확인합니다. 필요한 인증 파일이나 메타 태그는 Search Console에서 발급받아 추가합니다.
3. `https://solpop-arch.github.io/mdac-autofill/sitemap.xml`을 제출하고 각 페이지의 URL 검사에서 색인 상태를 확인합니다.
4. 실적 보고서에서 실제 검색어, 노출수, 클릭수를 확인하며 안내 내용을 보완합니다. 구조화 데이터나 사이트맵만으로 색인 또는 검색 순위가 보장되지는 않습니다.

이 저장소는 GitHub Pages의 `/mdac-autofill/` 하위 경로에 배포됩니다. `robots.txt`가 필요하다면 이 폴더가 아니라 호스트 루트인 `https://solpop-arch.github.io/robots.txt`에서 관리해야 합니다. 모든 페이지의 수집을 허용하려면 별도의 `robots.txt`는 필수가 아닙니다.
