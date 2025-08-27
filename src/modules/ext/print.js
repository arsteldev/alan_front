// Создаем ractive класс, для реализации открытия окна print подобно остальным окнам в kpischet
const ractive_print = new Ractive({
    el: $('#block-generation-pdf'),
    template: $('#tmp-block-generation-pdf').html(),
    data: {
        moment: moment,
        resObj: []
    }
});
// Вернуться на основное окно заказа
ractive_print.on('back-screen', function (context) {
    screen.selectScreen('.js-screen2');
});
// Необходимо сначала дать отрисоваться всей графике, перед тем как прятатать ее
$(document).ready(function() {
    //document.querySelector('.print-container').classList.add('hidden');
    setTimeout(() => {
        //document.querySelector('.PDF').click();
    },1000);
});

class Templates {
    constructor() {
        this.printContainer = document.querySelector('.print-container');
        this.contentsHeaders = {
            peculiarityHeader: 0,
            choiceHeader: 0,
            schemeHeader: 0,
            placingHeader: 0,
            acousticHeader: 0,
            reverbHeader: 0,
            directSplHeader: 0,
            totalSplHeader: 0,
            stiHeader: 0,
            alconsHeader: 0,
            specificationHeader: 0,
            recomendationsHeader: 0,
            characteristicsHeader: 0,
            equipmentsHeader: 0,
        };
        this.contentsNum = {
            peculiarityHeader: 0,
            choiceHeader: 0,
            schemeHeader: 0,
            placingHeader: 0,
            acousticHeader: 0,
            reverbHeader: 0,
            directSplHeader: 0,
            totalSplHeader: 0,
            stiHeader: 0,
            alconsHeader: 0,
            specificationHeader: 0,
            recomendationsHeader: 0,
            characteristicsHeader: 0,
            equipmentsHeader: 0,
        }
        this.contents = document.querySelector('#contents');
        this.firstChapterLink = this.contents.querySelector('#firstChapterLink');
        this.secondChapterLink = this.contents.querySelector('#secondChapterLink');
        this.secondChapterProfLink = this.contents.querySelector('#secondChapterProfLink');
        this.structSubchapterLink = this.contents.querySelector('#structSubchapterLink');
        this.placementSubchapterLink = this.contents.querySelector('#placementSubchapterLink');
        this.acousticSubchapterLink = this.contents.querySelector('#acousticSubchapterLink');
        this.reverbSubchapterLink = this.contents.querySelector('#reverbSubchapterLink');
        this.directSplSubchapterLink = this.contents.querySelector('#directSplSubchapterLink');
        this.totalSplSubchapterLink = this.contents.querySelector('#totalSplSubchapterLink');
        this.stiSubchapterLink = this.contents.querySelector('#stiSubchapterLink');
        this.alconsSubchapterLink = this.contents.querySelector('#alconsSubchapterLink');
        this.thirdChapterLink = this.contents.querySelector('#thirdChapterLink');
        this.recommendationsChapterLink = this.contents.querySelector('#recommendationsChapterLink');
        this.characteristicsSpecificationLink = this.contents.querySelector('#characteristicsSpecificationLink');
        this.appendixLink = this.contents.querySelector('#appendixLink');
    }
    createFooter = (pageNumber, template) => {
        let pn_string = String(pageNumber);
        if (pageNumber < 10) {
            pn_string = '0' + pn_string;
        }
        if (pageNumber % 2 === 0) {
            return `<div class="footer-1">
                        <div class="footer-block">
                            <p class="page-number">${pn_string}</p>
                            <p class="site">www.arstel.com</p>
                        </div>
                        <img class="footer-img" src="../../images/kpischet/ARSTEL_small.png" alt="arstel_logo">
                    </div>`;
        } else {
            if (+template === 1) {
                return `<div class="footer-2">
                        <img class="footer-img" src="../../images/kpischet/INTER-M_small.png" alt="inter-m_logo">
                        <div class="footer-block">
                            <p class="site">www.arstel.com</p>
                            <p class="page-number">${pn_string}</p>
                        </div>
                    </div>`;
            } else if (+template === 13) {
                return `<div class="footer-2">
                        <div>
                            <img class="footer-img" src="../../images/Affa_logo.png" alt="affa_logo">
                            <img class="footer-img" src="../../images/kpischet/INTER-M_small.png" alt="inter-m_logo" style="margin-left: 5mm;margin-bottom: 0.5mm;">
                        </div>
                        <div class="footer-block">
                            <p class="site">www.arstel.com</p>
                            <p class="page-number">${pn_string}</p>
                        </div>
                    </div>`;
            }
        }
    }
    renderPeculiarityChapter = (specials, pageNumber, сhapterNum, template) => {
        this.contentsHeaders.peculiarityHeader = pageNumber;
        this.contentsNum.peculiarityHeader = сhapterNum;
        let addedSpecialsCount = 0;
        let pageIdx = 1;
        while (addedSpecialsCount < specials.length) {
            let footer = this.createFooter(pageNumber, template);
            pageNumber++;
            this.createPeculiarityPage(pageIdx, footer, сhapterNum);
            addedSpecialsCount = this.addLinesToPeculiarityPage(pageIdx, addedSpecialsCount, specials);
            pageIdx++;
        }
        return pageNumber;
    }
    createPeculiarityPage = (idx, footer, сhapterNum) => {
        if (idx === 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="firstChapter-${idx}" class="body-container first">
                                                                                    <div class="first-wrapper">
                                                                                        <div class="first-header">
                                                                                            <div class="first-number">${сhapterNum}</div>
                                                                                            <div class="second-header-name">Особенности системы<br/>и требования заказчика</div>
                                                                                        </div>
                                                                                        <div class="first-body">
                                                                                            <div id="firstChapterTextBlock-${idx}" class="text-block"></div>
                                                                                        </div>
                                                                                    </div>
                                                                                    ${footer}
                                                                                </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="firstChapter-${idx}" class="body-container first">
                                                                                    <div class="first-wrapper">
                                                                                        <div class="first-body">
                                                                                            <div id="firstChapterTextBlock-${idx}" class="text-block"></div>
                                                                                        </div>
                                                                                    </div>
                                                                                    ${footer}
                                                                                </div>`);
        }
    }
    addLinesToPeculiarityPage = (pageIdx, addedSpecialsCount, specials) => {
        let isDone = false;
        let textBlock = document.querySelector(`#firstChapterTextBlock-${pageIdx}`);
        let textBlockHeight = textBlock.clientHeight;
        let calcBlockHeight = 0;
        while (!isDone) {

            let div = document.createElement('div');
            div.innerHTML = `<div id="textBlockLine-${specials[addedSpecialsCount].special_position}" class="text-block-line"><span class="text-block-num">${specials[addedSpecialsCount].special_position}. </span>${specials[addedSpecialsCount].special_text}</div>`;
            textBlock.appendChild(div);

            calcBlockHeight += div.clientHeight;

            if (calcBlockHeight >= textBlockHeight) {
                document.querySelector(`#textBlockLine-${specials[addedSpecialsCount].special_position}`).remove();
                isDone = true;
            } else {
                addedSpecialsCount++;
                if (addedSpecialsCount === specials.length) {
                    isDone = true;
                }
            }
        }
        return addedSpecialsCount;
    }
    renderChoiceChapter = (choices, pageNumber, сhapterNum, template) => {
        this.contentsHeaders.choiceHeader = pageNumber;
        this.contentsNum.choiceHeader = сhapterNum;
        let choicesText = '';
        if (template == 1) {
            choicesText = choices.modifiedText;
        } else if (template == 13) {
            choicesText = choices.modifiedTextAcoustic;
        }
        let pageIdx = 1;
        while (choicesText.length) {
            let footer = this.createFooter(pageNumber, template);
            pageNumber++;
            this.createChoicePage(pageIdx, footer, сhapterNum, template);
            choicesText = this.addTextToChoiceText(pageIdx, choicesText);
            pageIdx++;
        }
        return pageNumber;
    }
    createChoicePage = (idx, footer, сhapterNum, template) => {
        if (idx === 1) {
            if (+template === 1) {
                this.printContainer.insertAdjacentHTML('beforeend', `<div id="secondChapter-${idx}" class="body-container second">
                                                                                    <div class="second-wrapper">
                                                                                        <div class="second-header">
                                                                                            <div class="first-number">${сhapterNum}</div>
                                                                                            <div class="first-header-name">Выбор<br/>оборудования</div>
                                                                                        </div>
                                                                                        <div class="first-body">
                                                                                            <div id="secondChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                        </div>
                                                                                    </div>
                                                                                    ${footer}
                                                                                </div>`);
            } else if (+template === 13) {
                this.printContainer.insertAdjacentHTML('beforeend', `<div id="secondChapter-${idx}" class="body-container second">
                                                                                    <div class="second-wrapper">
                                                                                        <div class="second-header">
                                                                                            <div class="first-number">${сhapterNum}</div>
                                                                                            <div class="first-header-name">Акустический<br/>расчет</div>
                                                                                        </div>
                                                                                        <div class="first-body">
                                                                                            <div id="secondChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                        </div>
                                                                                    </div>
                                                                                    ${footer}
                                                                                </div>`);
            }
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="secondChapter-${idx}" class="body-container second">
                                                                                    <div class="second-wrapper">
                                                                                        <div class="first-body">
                                                                                            <div id="secondChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                        </div>
                                                                                    </div>
                                                                                    ${footer}
                                                                                </div>`);
        }
    }
    addTextToChoiceText = (idx, choicesText) => {
        if (choicesText.length > 2100) {
            //console.log(choicesText[2100])
            if (choicesText[2100] !== ' ') {
                for (let i = 2100; i > 0; i--) {
                    if (choicesText[i] === ' ') {
                        this.printContainer.querySelector(`#secondChapterTextBlock-${idx}`).textContent = choicesText.substr(0, i);
                        choicesText = choicesText.substr(i, choicesText.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#secondChapterTextBlock-${idx}`).textContent = choicesText.substr(0, 2100);
                choicesText = choicesText.substr(2100, choicesText.length - 1);
            }
        } else {
            if (choicesText.length < 1050) {
                this.printContainer.querySelector(`#secondChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#secondChapterTextBlock-${idx}`).textContent = choicesText;
            choicesText = '';
        }
        return choicesText;
    }
    renderSchemeChapter = (schemeImg, pageNumber, subChapterNum) => {
        this.contentsHeaders.schemeHeader = pageNumber;
        this.contentsNum.schemeHeader = subChapterNum;
        let footer = this.createFooter(pageNumber);
        pageNumber++;
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="structSubchapter" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Структурная схема проекта</div>
                                                                                    </div>
                                                                                    <div class="first-body pic">
                                                                                        <img src="../../files/Kpischet/Schemes/${schemeImg}" alt="">
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        return pageNumber;
    }
    renderPlacingChapter = (placingImg, pageNumber, subChapterNum) => {
        this.contentsHeaders.placingHeader = pageNumber;
        this.contentsNum.placingHeader = subChapterNum;
        let footer = this.createFooter(pageNumber);
        pageNumber++;
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="placementSubchapter" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Размещение блоков системы в шкафах</div>
                                                                                    </div>
                                                                                    <div class="first-body pic">
                                                                                        <img src="/files/Kpischet/Placings/${placingImg}" alt="">
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        return pageNumber;
    }
    /* + acoustic */
    renderAcousticChapter = (acousticInfo, pageNumber, subChapterNum, template, kpId, imgCount) => {
        let i = 1;
        this.contentsHeaders.acousticHeader = pageNumber;
        this.contentsNum.acousticHeader = subChapterNum;
        if (acousticInfo.acousticImg1) {
            let footer = this.createFooter(pageNumber, template);
            this.createAcousticImg1(pageNumber, subChapterNum, acousticInfo.acousticImg1, acousticInfo.acousticImgName1, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (acousticInfo.acousticImg2) {
            let footer = this.createFooter(pageNumber, template);
            this.createAcousticImg2(pageNumber, subChapterNum, acousticInfo.acousticImg2, acousticInfo.acousticImgName2, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (acousticInfo.acousticTextarea) {
            while (acousticInfo.acousticTextarea.length) {
                let footer = this.createFooter(pageNumber, template);
                pageNumber++;
                this.createAcousticPage(footer, subChapterNum, i);
                acousticInfo.acousticTextarea = this.addTextToAcousticText(i, acousticInfo.acousticTextarea);
                i++;
            }
        }
        return {
            pagesProf: pageNumber,
            imgCount
        };
    }
    createAcousticImg1 = (pageNumber, subChapterNum, acousticImg1, acousticImgName1, kpId, footer, idx, imgCount) => {
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="acousticSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Размещение акустических систем</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-acoustic-1">
                                                                                        <div class="pic-description-acoustic-1"><span class="pic-span">рис. ${imgCount}</span><br/>${acousticImgName1}</div>
                                                                                        <img src="/files/Kpischet/Acoustic/${kpId}/${acousticImg1}" alt="">
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
    }
    createAcousticImg2 = (pageNumber, subChapterNum, acousticImg2, acousticImgName2, kpId, footer, idx, imgCount) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="acousticSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Размещение акустических систем</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-acoustic-2">
                                                                                        <img src="/files/Kpischet/Acoustic/${kpId}/${acousticImg2}" alt="">
                                                                                        <div class="pic-description-acoustic-2"><span class="pic-span">рис. ${imgCount}</span><br/>${acousticImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="acousticSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body pic pic-acoustic-2">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/Acoustic/${kpId}/${acousticImg2}" alt="" class="img-pic-acoustic-2">
                                                                                        </div>
                                                                                        <div class="pic-description-acoustic-2"><span class="pic-span">рис. ${imgCount}</span><br/>${acousticImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    createAcousticPage = (footer, subChapterNum, idx) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="acousticSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Размещение акустических систем</div>
                                                                                    </div>
                                                                                    <div class="first-body">
                                                                                         <div id="acousticChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="acousticSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body">
                                                                                        <div id="acousticChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    addTextToAcousticText = (idx, acousticText) => {
        if (acousticText.length > 2100) {
            //console.log(acousticText[2100])
            if (acousticText[2100] !== ' ') {
                for (let i = 2100; i > 0; i--) {
                    if (acousticText[i] === ' ') {
                        this.printContainer.querySelector(`#acousticChapterTextBlock-${idx}`).textContent = acousticText.substr(0, i);
                        acousticText = acousticText.substr(i, acousticText.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#acousticChapterTextBlock-${idx}`).textContent = acousticText.substr(0, 2100);
                acousticText = acousticText.substr(2100, acousticText.length - 1);
            }
        } else {
            if (acousticText.length < 1050) {
                this.printContainer.querySelector(`#acousticChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#acousticChapterTextBlock-${idx}`).textContent = acousticText;
            acousticText = '';
        }
        return acousticText;
    }
    /* - acoustic */
    /* + reverb */
    renderReverbChapter = (reverbInfo, pageNumber, subChapterNum, template, kpId, imgCount) => {
        let i = 1;
        this.contentsHeaders.reverbHeader = pageNumber;
        this.contentsNum.reverbHeader = subChapterNum;
        if (reverbInfo.reverbImg) {
            let footer = this.createFooter(pageNumber, template);
            this.createReverbImg(pageNumber, subChapterNum, reverbInfo.reverbImg, reverbInfo.reverbImgName, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (reverbInfo.reverbTextarea) {
            while (reverbInfo.reverbTextarea.length) {
                let footer = this.createFooter(pageNumber, template);
                pageNumber++;
                this.createReverbPage(footer, subChapterNum, i);
                reverbInfo.reverbTextarea = this.addTextToReverbText(i, reverbInfo.reverbTextarea);
                i++;
            }
        }
        return {
            pagesProf: pageNumber,
            imgCount
        };
    }
    createReverbImg = (pageNumber, subChapterNum, reverbImg, reverbImgName, kpId, footer, idx, imgCount) => {
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="reverbSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет времени реверберации</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-reverb">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/Reverb/${kpId}/${reverbImg}" alt="" class="img-pic-reverb">
                                                                                        </div>
                                                                                        <div class="pic-description-reverb"><span class="pic-span">рис. ${imgCount}</span><br/>${reverbImgName}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
    }
    createReverbPage = (footer, subChapterNum, idx) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="reverbSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет времени реверберации</div>
                                                                                    </div>
                                                                                    <div class="first-body">
                                                                                         <div id="reverbChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="reverbSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body">
                                                                                        <div id="reverbChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
}
    addTextToReverbText = (idx, reverbTextarea) => {
        if (reverbTextarea.length > 2100) {
            //console.log(reverbTextarea[2100])
            if (reverbTextarea[2100] !== ' ') {
                for (let i = 2100; i > 0; i--) {
                    if (reverbTextarea[i] === ' ') {
                        this.printContainer.querySelector(`#reverbChapterTextBlock-${idx}`).textContent = reverbTextarea.substr(0, i);
                        reverbTextarea = reverbTextarea.substr(i, reverbTextarea.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#reverbChapterTextBlock-${idx}`).textContent = reverbTextarea.substr(0, 2100);
                reverbTextarea = reverbTextarea.substr(2100, reverbTextarea.length - 1);
            }
        } else {
            if (reverbTextarea.length < 1050) {
                this.printContainer.querySelector(`#reverbChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#reverbChapterTextBlock-${idx}`).textContent = reverbTextarea;
            reverbTextarea = '';
        }
        return reverbTextarea;
    }
    /* - reverb */
    /* + directSpl */
    renderDirectSplChapter = (directSplInfo, pageNumber, subChapterNum, template, kpId, imgCount) => {
        let i = 1;
        this.contentsHeaders.directSplHeader = pageNumber;
        this.contentsNum.directSplHeader = subChapterNum;
        if (directSplInfo.directSplImg1) {
            let footer = this.createFooter(pageNumber, template);
            this.createDirectSplImg1(pageNumber, subChapterNum, directSplInfo.directSplImg1, directSplInfo.directSplImgName1, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (directSplInfo.directSplImg2) {
            let footer = this.createFooter(pageNumber, template);
            this.createDirectSplImg2(pageNumber, subChapterNum, directSplInfo.directSplImg2, directSplInfo.directSplImgName2, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (directSplInfo.directSplTextarea) {
            while (directSplInfo.directSplTextarea.length) {
                let footer = this.createFooter(pageNumber, template);
                pageNumber++;
                this.createDirectSplPage(footer, subChapterNum, i);
                directSplInfo.directSplTextarea = this.addTextToDirectSplText(i, directSplInfo.directSplTextarea);
                i++;
            }
        }
        return {
            pagesProf: pageNumber,
            imgCount
        };
    }
    createDirectSplImg1 = (pageNumber, subChapterNum, directSplImg1, directSplImgName1, kpId, footer, idx, imgCount) => {
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="directSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Direct SPL</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-acoustic-1">
                                                                                        <div class="pic-description-acoustic-1"><span class="pic-span">рис. ${imgCount}</span><br/>${directSplImgName1}</div>
                                                                                        <img src="/files/Kpischet/DirectSpl/${kpId}/${directSplImg1}" alt="">
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
    }
    createDirectSplImg2 = (pageNumber, subChapterNum, directSplImg2, directSplImgName2, kpId, footer, idx, imgCount) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="directSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Direct SPL</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-acoustic-2">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/DirectSpl/${kpId}/${directSplImg2}" alt="" class="img-pic-acoustic-2">
                                                                                        </div>
                                                                                        <div class="pic-description-acoustic-2"><span class="pic-span">рис. ${imgCount}</span><br/>${directSplImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="directSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body pic pic-acoustic-2">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/DirectSpl/${kpId}/${directSplImg2}" alt="" class="img-pic-acoustic-2">
                                                                                        </div>
                                                                                        <div class="pic-description-acoustic-2"><span class="pic-span">рис. ${imgCount}</span><br/>${directSplImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    createDirectSplPage = (footer, subChapterNum, idx) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="directSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Direct SPL</div>
                                                                                    </div>
                                                                                    <div class="first-body">
                                                                                         <div id="directSplChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="directSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body">
                                                                                        <div id="directSplChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    addTextToDirectSplText = (idx, directSplTextarea) => {
        if (directSplTextarea.length > 2100) {
            //console.log(directSplTextarea[2100])
            if (directSplTextarea[2100] !== ' ') {
                for (let i = 2100; i > 0; i--) {
                    if (directSplTextarea[i] === ' ') {
                        this.printContainer.querySelector(`#directSplChapterTextBlock-${idx}`).textContent = directSplTextarea.substr(0, i);
                        directSplTextarea = directSplTextarea.substr(i, directSplTextarea.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#directSplChapterTextBlock-${idx}`).textContent = directSplTextarea.substr(0, 2100);
                directSplTextarea = directSplTextarea.substr(2100, directSplTextarea.length - 1);
            }
        } else {
            if (directSplTextarea.length < 1050) {
                this.printContainer.querySelector(`#directSplChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#directSplChapterTextBlock-${idx}`).textContent = directSplTextarea;
            directSplTextarea = '';
        }
        return directSplTextarea;
    }
    /* - directSpl */
    /* + totalSpl */
    renderTotalSplChapter = (totalSplInfo, pageNumber, subChapterNum, template, kpId, imgCount) => {
        let i = 1;
        this.contentsHeaders.totalSplHeader = pageNumber;
        this.contentsNum.totalSplHeader = subChapterNum;
        if (totalSplInfo.totalSplImg) {
            let footer = this.createFooter(pageNumber, template);
            this.createTotalSplImg(pageNumber, subChapterNum, totalSplInfo.totalSplImg, totalSplInfo.totalSplImgName, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (totalSplInfo.totalSplTextarea) {
            while (totalSplInfo.totalSplTextarea.length) {
                let footer = this.createFooter(pageNumber, template);
                pageNumber++;
                this.createTotalSplPage(footer, subChapterNum, i);
                totalSplInfo.totalSplTextarea = this.addTextToTotalSplText(i, totalSplInfo.totalSplTextarea);
                i++;
            }
        }
        return {
            pagesProf: pageNumber,
            imgCount
        };
    }
    createTotalSplImg = (pageNumber, subChapterNum, totalSplImg, totalSplImgName, kpId, footer, idx, imgCount) => {
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="totalSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Total SPL</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-acoustic-1">
                                                                                        <div class="pic-description-acoustic-1"><span class="pic-span">рис. ${imgCount}</span><br/>${totalSplImgName}</div>
                                                                                        <img src="/files/Kpischet/TotalSpl/${kpId}/${totalSplImg}" alt="">
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
    }
    createTotalSplPage = (footer, subChapterNum, idx) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="totalSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Total SPL</div>
                                                                                    </div>
                                                                                    <div class="first-body">
                                                                                         <div id="totalSplChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="totalSplSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body">
                                                                                        <div id="totalSplChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    addTextToTotalSplText = (idx, totalSplTextarea) => {
        if (totalSplTextarea.length > 2100) {
            //console.log(totalSplTextarea[2100])
            if (totalSplTextarea[2100] !== ' ') {
                for (let i = 2100; i > 0; i--) {
                    if (totalSplTextarea[i] === ' ') {
                        this.printContainer.querySelector(`#totalSplChapterTextBlock-${idx}`).textContent = totalSplTextarea.substr(0, i);
                        totalSplTextarea = totalSplTextarea.substr(i, totalSplTextarea.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#totalSplChapterTextBlock-${idx}`).textContent = totalSplTextarea.substr(0, 2100);
                totalSplTextarea = totalSplTextarea.substr(2100, totalSplTextarea.length - 1);
            }
        } else {
            if (totalSplTextarea.length < 1050) {
                this.printContainer.querySelector(`#totalSplChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#totalSplChapterTextBlock-${idx}`).textContent = totalSplTextarea;
            totalSplTextarea = '';
        }
        return totalSplTextarea;
    }
    /* - totalSpl */
    /* + sti */
    renderStiChapter = (stiInfo, pageNumber, subChapterNum, template, kpId, imgCount) => {
        let i = 1;
        this.contentsHeaders.stiHeader = pageNumber;
        this.contentsNum.stiHeader = subChapterNum;
        if (stiInfo.stiImg1) {
            let footer = this.createFooter(pageNumber, template);
            this.createStiImg1(pageNumber, subChapterNum, stiInfo.stiImg1, stiInfo.stiImgName1, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (stiInfo.stiImg2) {
            let footer = this.createFooter(pageNumber, template);
            this.createStiImg2(pageNumber, subChapterNum, stiInfo.stiImg2, stiInfo.stiImgName2, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (stiInfo.stiTextarea) {
            while (stiInfo.stiTextarea.length) {
                let footer = this.createFooter(pageNumber, template);
                pageNumber++;
                this.createStiPage(footer, subChapterNum, i);
                stiInfo.stiTextarea = this.addTextToStiText(i, stiInfo.stiTextarea);
                i++;
            }
        }
        return {
            pagesProf: pageNumber,
            imgCount
        };
    }
    createStiImg1 = (pageNumber, subChapterNum, stiImg1, stiImgName1, kpId, footer, idx, imgCount) => {
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="stiSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет коэффициента STI</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-sti-1">
                                                                                        <div class="left-text">
                                                                                            <p class="pic-span span-left">STI – коэффициент разборчивости<br/>речи</p>
                                                                                            Коэффициент вычисляется на основе семейства<br/>кривых частотно-контрастных характеристики<br/>и содержит информацию о характере<br/>искажения сигнала помещением.<br/>
                                                                                            Разборчивость считается достаточной,<br/>если коэффициент превышает 0,45.<br/>
                                                                                            <p class="pic-span span-left">Нормы STI:</p>
                                                                                            0,76 … 1 – отлично<br/>
                                                                                            0,61 … 0,75 – хорошо<br/>
                                                                                            0,46 … 0,6 – удовлетворительно<br/>
                                                                                            0,31 … 0,45 – плохо<br/>
                                                                                            0 … 0,3 – неприемлемо<br/>
                                                                                        </div>
                                                                                        <img src="/files/Kpischet/Sti/${kpId}/${stiImg1}" alt="" class="pic-stic-1-img">
                                                                                    </div>
                                                                                    <div class="pic-description-sti"><div><span class="pic-span">рис. ${imgCount}</span><br/>${stiImgName1}</div></div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
    }
    createStiImg2 = (pageNumber, subChapterNum, stiImg2, stiImgName2, kpId, footer, idx, imgCount) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="stiSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет коэффициента STI</div>
                                                                                    </div>
                                                                                     <div class="first-body pic pic-reverb">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/Sti/${kpId}/${stiImg2}" alt="" class="img-pic-reverb">
                                                                                        </div>
                                                                                        <div class="pic-description-reverb"><span class="pic-span">рис. ${imgCount}</span><br/>${stiImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="stiSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body pic pic-reverb">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/Sti/${kpId}/${stiImg2}" alt="" class="img-pic-reverb">
                                                                                        </div>
                                                                                        <div class="pic-description-reverb"><span class="pic-span">рис. ${imgCount}</span><br/>${stiImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    createStiPage = (footer, subChapterNum, idx) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="stiSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет коэффициента STI</div>
                                                                                    </div>
                                                                                    <div class="first-body">
                                                                                         <div id="stiChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="stiSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body">
                                                                                        <div id="stiChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    addTextToStiText = (idx, stiTextarea) => {
        if (stiTextarea.length > 2100) {
            //console.log(stiTextarea[2100])
            if (stiTextarea[2100] !== ' ') {
                for (let i = 2100; i > 0; i--) {
                    if (stiTextarea[i] === ' ') {
                        this.printContainer.querySelector(`#stiChapterTextBlock-${idx}`).textContent = stiTextarea.substr(0, i);
                        stiTextarea = stiTextarea.substr(i, stiTextarea.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#stiChapterTextBlock-${idx}`).textContent = stiTextarea.substr(0, 2100);
                stiTextarea = stiTextarea.substr(2100, stiTextarea.length - 1);
            }
        } else {
            if (stiTextarea.length < 1050) {
                this.printContainer.querySelector(`#stiChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#stiChapterTextBlock-${idx}`).textContent = stiTextarea;
            stiTextarea = '';
        }
        return stiTextarea;
    }
    /* - sti */
    /* + alcons */
    renderAlconsChapter = (alconsInfo, pageNumber, subChapterNum, template, kpId, imgCount) => {
        let i = 1;
        this.contentsHeaders.alconsHeader = pageNumber;
        this.contentsNum.alconsHeader = subChapterNum;
        if (alconsInfo.alconsImg1) {
            let footer = this.createFooter(pageNumber, template);
            this.createAlconsImg1(pageNumber, subChapterNum, alconsInfo.alconsImg1, alconsInfo.alconsImgName1, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (alconsInfo.alconsImg2) {
            let footer = this.createFooter(pageNumber, template);
            this.createAlconsImg2(pageNumber, subChapterNum, alconsInfo.alconsImg2, alconsInfo.alconsImgName2, kpId, footer, i, imgCount);
            pageNumber++;
            imgCount++;
            i++;
        }
        if (alconsInfo.alconsTextarea) {
            while (alconsInfo.alconsTextarea.length) {
                let footer = this.createFooter(pageNumber, template);
                pageNumber++;
                this.createAlconsPage(footer, subChapterNum, i);
                alconsInfo.alconsTextarea = this.addTextToAlconsText(i, alconsInfo.alconsTextarea);
                i++;
            }
        }
        return {
            pagesProf: pageNumber,
            imgCount
        };
    }
    createAlconsImg1 = (pageNumber, subChapterNum, alconsImg1, alconsImgName1, kpId, footer, idx, imgCount) => {
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="alconsSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Alcons</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-sti-1">
                                                                                        <div class="left-text">
                                                                                            <p class="pic-span span-left">Alcons - оценка потерь артикуляционных<br/>согласных.</p>
                                                                                            Согласные сильнее влияют на разборчивость<br/>речи, чем гласные. Поэтому, если<br/>согласные звучат четко, то и речь в целом<br/>понимается намного лучше.<br/>
                                                                                            Коэффициент Alcons не должен превышать<br/>10% для приемлемой разборчивости речи.<br/>
                                                                                            <p class="pic-span span-left">Нормы Alcons:</p>
                                                                                            0% … 7% – очень хорошо<br/>
                                                                                            7% … 11% – хорошо<br/>
                                                                                            11% … 15% – средне<br/>
                                                                                            15% … 18% – плохо<br/>
                                                                                            18% и больше – неприемлемо<br/>
                                                                                        </div>
                                                                                        <img src="/files/Kpischet/Alcons/${kpId}/${alconsImg1}" alt="" class="pic-stic-1-img">
                                                                                    </div>
                                                                                    <div class="pic-description-sti"><div><span class="pic-span">рис. ${imgCount}</span><br/>${alconsImgName1}</div></div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
    }
    createAlconsImg2 = (pageNumber, subChapterNum, alconsImg2, alconsImgName2, kpId, footer, idx, imgCount) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="alconsSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Alcons</div>
                                                                                    </div>
                                                                                    <div class="first-body pic pic-reverb">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/Alcons/${kpId}/${alconsImg2}" alt="" class="img-pic-reverb">
                                                                                        </div>
                                                                                        <div class="pic-description-reverb"><span class="pic-span">рис. ${imgCount}</span><br/>${alconsImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="alconsSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body pic pic-reverb">
                                                                                        <div style="width: 100%; display: flex; justify-content: center;">
                                                                                            <img src="/files/Kpischet/Alcons/${kpId}/${alconsImg2}" alt="" class="img-pic-reverb">
                                                                                        </div>
                                                                                        <div class="pic-description-reverb"><span class="pic-span">рис. ${imgCount}</span><br/>${alconsImgName2}</div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    createAlconsPage = (footer, subChapterNum, idx) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="alconsSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Расчет Alcons</div>
                                                                                    </div>
                                                                                    <div class="first-body">
                                                                                         <div id="alconsChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="alconsSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body">
                                                                                        <div id="alconsChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }
    }
    addTextToAlconsText = (idx, alconsTextarea) => {
        if (alconsTextarea.length > 2100) {
            //console.log(alconsTextarea[2100])
            if (alconsTextarea[2100] !== ' ') {
                for (let i = 2100; i > 0; i--) {
                    if (alconsTextarea[i] === ' ') {
                        this.printContainer.querySelector(`#alconsChapterTextBlock-${idx}`).textContent = alconsTextarea.substr(0, i);
                        alconsTextarea = alconsTextarea.substr(i, alconsTextarea.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#alconsChapterTextBlock-${idx}`).textContent = alconsTextarea.substr(0, 2100);
                alconsTextarea = alconsTextarea.substr(2100, alconsTextarea.length - 1);
            }
        } else {
            if (alconsTextarea.length < 1050) {
                this.printContainer.querySelector(`#alconsChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#alconsChapterTextBlock-${idx}`).textContent = alconsTextarea;
            alconsTextarea = '';
        }
        return alconsTextarea;
    }
    /* - alcons */
    /* + conclusions */
    renderConclusions = (conclusionsInfo, pageNumber, subChapterNum, template, kpId, imgCount) => {
        let i = 1;
        while (conclusionsInfo.conclusionsTextarea1.length) {
            let footer = this.createFooter(pageNumber, template);
            pageNumber++;
            this.createConclusionsPage(footer, subChapterNum, i, conclusionsInfo.conclusionsTextarea2);
            conclusionsInfo.conclusionsTextarea1 = this.addTextToConclusionsText(i, conclusionsInfo.conclusionsTextarea1);
            i++;
        }
        document.querySelector(`#conclusionsSubchapter-${i - 1}`).children[0].children[1].insertAdjacentHTML('beforeend', `<div class="recommendations-conclusions">
                                                                                                                                        <p class="pic-span" style="font-size: 5mm; margin-bottom: 20px;">Рекомендации:</p>
                                                                                                                                        ${conclusionsInfo.conclusionsTextarea2}
                                                                                                                                    </div>`);
        return {
            pagesProf: pageNumber,
            imgCount
        };
    }
    createConclusionsPage = (footer, subChapterNum, idx, conclusionsTextarea2) => {
        if (idx == 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="conclusionsSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="second-header small">
                                                                                        <div class="first-number">${subChapterNum}</div>
                                                                                        <div class="first-header-name">Выводы</div>
                                                                                    </div>
                                                                                    <div class="first-body" style="flex-direction: column; justify-content: flex-start;">
                                                                                        <div id="conclusionsChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="conclusionsSubchapter-${idx}" class="body-container second">
                                                                                <div class="second-wrapper">
                                                                                    <div class="first-body" style="flex-direction: column; justify-content: flex-start;">
                                                                                        <div id="conclusionsChapterTextBlock-${idx}" class="second-chapter-text-block"></div>
                                                                                    </div>
                                                                                </div>
                                                                                ${footer}
                                                                            </div>`);
        }

    }
    addTextToConclusionsText = (idx, conclusionsTextarea1) => {
        if (conclusionsTextarea1.length > 1500) {
            //console.log(conclusionsTextarea1[1500])
            if (conclusionsTextarea1[1500] !== ' ') {
                for (let i = 1500; i > 0; i--) {
                    if (conclusionsTextarea1[i] === ' ') {
                        this.printContainer.querySelector(`#conclusionsChapterTextBlock-${idx}`).textContent = conclusionsTextarea1.substr(0, i);
                        conclusionsTextarea1 = conclusionsTextarea1.substr(i, conclusionsTextarea1.length - 1);
                        break;
                    }
                }
            } else {
                this.printContainer.querySelector(`#conclusionsChapterTextBlock-${idx}`).textContent = conclusionsTextarea1.substr(0, 1500);
                conclusionsTextarea1 = conclusionsTextarea1.substr(1500, conclusionsTextarea1.length - 1);
            }
        } else {
            if (conclusionsTextarea1.length < 500) {
                this.printContainer.querySelector(`#conclusionsChapterTextBlock-${idx}`).classList.add('block-1');
            }
            this.printContainer.querySelector(`#conclusionsChapterTextBlock-${idx}`).textContent = conclusionsTextarea1;
            conclusionsTextarea1 = '';
        }
        return conclusionsTextarea1;
    }
    /* - conclusions */
    renderSpecificationChapter = (models, sum, pageNumber, сhapterNum, currency, template) => {
        this.contentsHeaders.specificationHeader = pageNumber;
        this.contentsNum.specificationHeader = сhapterNum;
        // Распределяем модели по страницам
        const modelsByPages = [];
        if (models.length <= 2) {
            modelsByPages.push(models);
        } else {
            modelsByPages.push([models[0], models[1], models[2]]);
            let arr = [];
            for (let i = 3; i < models.length; i++) {
                arr.push(models[i]);
                if (arr.length === 4) {
                    modelsByPages.push([...arr]);
                    arr.length = 0;
                }
            }
            if (arr.length) {
                modelsByPages.push([...arr]);
                arr.length = 0;
            }
        }
        //console.log(modelsByPages)
        // Отрисовываем сумму
        const sumLine = this.createSumLine(sum, currency);
        this.modelCount = 0;
        // Отрисовываем страницы
        modelsByPages.forEach((pageModels, idx) => {
            let footer = this.createFooter(pageNumber, template);
            if (idx === modelsByPages.length - 1) {
                if (pageModels.length < 3) {
                    this.createSpecificationPage(сhapterNum, idx, footer, pageModels, sumLine, currency);
                } else {
                    this.createSpecificationPage(сhapterNum, idx, footer, pageModels, '', currency);
                    pageNumber++;
                    footer = this.createFooter(pageNumber, template);
                    this.createSpecificationPage(сhapterNum, idx, footer, [], sumLine, currency);
                }
            } else {
                this.createSpecificationPage(сhapterNum, idx, footer, pageModels, '', currency);
            }
            pageNumber++;
        });
        this.modelCount = 0;
        return pageNumber;
    }
    createSpecificationPage = (сhapterNum, idx, footer, models, sumLine='', currency) => {
        let currencySymbol = '';
        switch (currency) {
            case 0:
                currencySymbol = '$';
                break;
            case 1:
                currencySymbol = '€';
                break;
            case 2:
                currencySymbol = '₽';
                break;
        }
        if (models.length) {
            if (idx === 0) {
                let modelLines = this.createModelsLines(models, sumLine, currency);
                this.printContainer.insertAdjacentHTML('beforeend', `<div id="thirdChapter-${idx}" class="body-container specification">
                                                                                        <div class="specification-wrapper">
                                                                                            <div class="specification-header">
                                                                                                <div class="first-number">${сhapterNum}</div>
                                                                                                <div class="first-header-name">Спецификафия<br/>оборудования</div>
                                                                                            </div>
                                                                                            <div class="specification-header-line">
                                                                                                <div class="specification-header-cell left"><p class="left">№</p></div>
                                                                                                <div class="specification-header-cell left pl4"><p class="left">Наименование,<br/>описание оборудования</p></div>
                                                                                                <div class="specification-header-cell"><p>Кол-во,<br/>шт</p></div>
                                                                                                <div class="specification-header-cell"><p>Цена, ${currencySymbol}</p></div>
                                                                                                <div class="specification-header-cell"><p>Сумма, ${currencySymbol}</p></div>
                                                                                                <div class="specification-header-cell"><p>Наличие</p></div>
                                                                                                <div class="specification-header-cell"><p>Фото<br/>оборудования</p></div>
                                                                                            </div>
                                                                                            ${modelLines}
                                                                                        </div>
                                                                                        <div class="specification-footer">
                                                                                            ${footer}
                                                                                        </div>
                                                                                    </div>`);
            } else {
                let modelLines = this.createModelsLines(models, sumLine, currency);
                this.printContainer.insertAdjacentHTML('beforeend', `<div id="thirdChapter-${idx}" class="body-container specification">
                                                                                        <div class="specification-wrapper-1">
                                                                                            <div class="specification-header-line">
                                                                                                <div class="specification-header-cell left"><p class="left">№</p></div>
                                                                                                <div class="specification-header-cell left pl4"><p class="left">Наименование,<br/>описание оборудования</p></div>
                                                                                                <div class="specification-header-cell"><p>Кол-во,<br/>шт</p></div>
                                                                                                <div class="specification-header-cell"><p>Цена, ${currencySymbol}</p></div>
                                                                                                <div class="specification-header-cell"><p>Сумма, ${currencySymbol}</p></div>
                                                                                                <div class="specification-header-cell"><p>Наличие</p></div>
                                                                                                <div class="specification-header-cell"><p>Фото<br/>оборудования</p></div>
                                                                                            </div>
                                                                                            ${modelLines}
                                                                                        </div>
                                                                                        <div class="specification-footer">
                                                                                            ${footer}
                                                                                        </div>
                                                                                    </div>`);
            }
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="thirdChapter-${idx}" class="body-container specification">
                                                                                        <div class="specification-wrapper-1">
                                                                                            <div class="specification-header-line">
                                                                                                <div class="specification-header-cell left"><p class="left">№</p></div>
                                                                                                <div class="specification-header-cell left pl4"><p class="left">Наименование,<br/>описание оборудования</p></div>
                                                                                                <div class="specification-header-cell"><p>Кол-во,<br/>шт</p></div>
                                                                                                <div class="specification-header-cell"><p>Цена, $</p></div>
                                                                                                <div class="specification-header-cell"><p>Сумма, $</p></div>
                                                                                                <div class="specification-header-cell"><p>Наличие</p></div>
                                                                                                <div class="specification-header-cell"><p>Фото<br/>оборудования</p></div>
                                                                                            </div>
                                                                                            ${sumLine}
                                                                                        </div>
                                                                                        <div class="specification-footer">
                                                                                            ${footer}
                                                                                        </div>
                                                                                    </div>`);
        }
    }
    createModelsLines = (models, sumLine, currency) => {
        let modelLines = '';
        // Подготавливаем модели к выводу
        models.forEach((model, index) => {
            let brend = '';
            let presence = '';
            switch (model.brend) {
                case '1':
                    brend = 'Affa';
                    break;
                case '4':
                    brend = 'Arstel';
                    break;
                case '5':
                    brend = 'Inter-M';
                    break;
                case '11':
                    brend = 'Rondo';
                    break;
                case '12':
                    brend = 'LDA';
                    break;
            }
            switch (model.presence) {
                case '-2':
                    presence = '+';
                    break;
                case '0':
                    presence = '-';
                    break;
                case '-1':
                    presence = 'заказ';
                    break;
                case '1':
                    presence = 'январь';
                    break;
                case '2':
                    presence = 'февраль';
                    break;
                case '3':
                    presence = 'март';
                    break;
                case '4':
                    presence = 'апрель';
                    break;
                case '5':
                    presence = 'май';
                    break;
                case '6':
                    presence = 'июнь';
                    break;
                case '7':
                    presence = 'июль';
                    break;
                case '8':
                    presence = 'август';
                    break;
                case '9':
                    presence = 'сентябрь';
                    break;
                case '10':
                    presence = 'октябрь';
                    break;
                case '11':
                    presence = 'ноябрь';
                    break;
                case '12':
                    presence = 'декабрь';
                    break;
            }
            let resultPriceOne = 0;
            let resultPriceAll = 0;
            switch (currency) {
                case 0:
                    resultPriceOne = model.priceOne;
                    resultPriceAll = model.priceAll;
                    break;
                case 1:
                    resultPriceOne = Math.round((model.priceOne * 106) / 96);
                    resultPriceAll = Math.round((model.priceAll * 106) / 96);
                    break;
                case 2:
                    resultPriceOne = model.priceOne * 106;
                    resultPriceAll = model.priceAll * 106;
                    break;
            }
            this.modelCount++;
            modelLines += `<div class="specification-line">
                                <div class="specification-line-cell left"><p>${this.modelCount}</p></div>
                                <div class="specification-line-cell left">
                                    <div class="naming-wrapper">
                                        <p class="name">${brend}, ${model.name}</p>
                                        <p class="description">${model.short_note}</p>
                                    </div>
                                </div>
                                <div class="specification-line-cell"><p>${model.model_count}</p></div>
                                <div class="specification-line-cell"><p>${resultPriceOne}</p></div>
                                <div class="specification-line-cell"><p>${resultPriceAll}</p></div>
                                <div class="specification-line-cell"><p>${presence}</p></div>
                                <div class="specification-line-cell"><img src="http://zend2.arstel.su/phpscript/show.php?name=${model.path}&width=300&height=300" alt=""></div>
                            </div>`;
        });
        modelLines += sumLine;
        return modelLines;
    }
    createSumLine = (sum, currency) => {
        let resultSum = '';
        switch (currency) {
            case 0:
                resultSum = `${sum.dollar} $`;
                break;
            case 1:
                resultSum = `${Math.round((sum.dollar * 106) / 96)} €`;
                break;
            case 2:
                resultSum = `${sum.rub} ₽`;
                break;
        }
        return `<div class="sum-line">
                    <div class="sum-name">Итого:</div>
                    <div class="sum">${resultSum}</div>
                </div>
                <div class="sum-description-line">
                    <div class="sum-text-left">По условиям договора поставка осуществляется при<br/>100% предоплате со склада в Санкт-Петербурге.</div>
                    <div class="sum-text-right">Цены указаны с учетом НДС 20%. Срок поставки оборудования<br/>под заказ - 3 месяца с момента оплаты счета.</div>
                </div>`;
    }
    renderRecomendationChapter = (recomendations, pageNumber, сhapterNum, template) => {
        this.contentsHeaders.recomendationsHeader = pageNumber;
        this.contentsNum.recomendationsHeader = сhapterNum;
        // Распределяем модели по страницам
        const modelsByPages = [];
        if (recomendations.length <= 2) {
            modelsByPages.push(recomendations);
        } else {
            modelsByPages.push([recomendations[0], recomendations[1], recomendations[2]]);
            let arr = [];
            for (let i = 3; i < recomendations.length; i++) {
                arr.push(recomendations[i]);
                if (arr.length === 4) {
                    modelsByPages.push([...arr]);
                    arr.length = 0;
                }
            }
            if (arr.length) {
                modelsByPages.push([...arr]);
                arr.length = 0;
            }
        }

        let pageIdx = 1;
        modelsByPages.forEach(models => {
            let footer = this.createFooter(pageNumber, template);
            pageNumber++;
            this.createRecomendationChapter(pageIdx, footer, сhapterNum);
            this.addLinesToRecomendationPage(pageIdx, models);
            pageIdx++;
        });
        return pageNumber;
    }
    createRecomendationChapter = (idx, footer, сhapterNum) => {
        if (idx === 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="recommendations-${idx}" class="body-container specification">
                                                                                    <div id="recommendationsWrapper-${idx}" class="specification-wrapper">
                                                                                        <div class="specification-header small">
                                                                                            <div class="first-number">${сhapterNum}</div>
                                                                                            <div class="first-header-name">Рекомендации по дополнительному<br/>оборудованию системы</div>
                                                                                        </div>
                                                                                        <div class="specification-header-line line-small">
                                                                                            <div class="specification-header-cell left"><p class="left">№</p></div>
                                                                                            <div class="specification-header-cell left pl4"><p class="left">Наименование,<br/>описание оборудования</p></div>
                                                                                            <div class="specification-header-cell"><p>Кол-во,<br/>шт</p></div>
                                                                                            <div class="specification-header-cell left pl4"><p>Примечание</p></div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="specification-footer">
                                                                                        ${footer}
                                                                                    </div>
                                                                                </div>`);
        } else {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="recommendations-${idx}" class="body-container specification">
                                                                                    <div id="recommendationsWrapper-${idx}" class="specification-wrapper" style="padding-top: 20mm;">
                                                                                        <div class="specification-header-line line-small">
                                                                                            <div class="specification-header-cell left"><p class="left">№</p></div>
                                                                                            <div class="specification-header-cell left pl4"><p class="left">Наименование,<br/>описание оборудования</p></div>
                                                                                            <div class="specification-header-cell"><p>Кол-во,<br/>шт</p></div>
                                                                                            <div class="specification-header-cell left pl4"><p>Примечание</p></div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="specification-footer">
                                                                                        ${footer}
                                                                                    </div>
                                                                                </div>`);
        }
    }
    addLinesToRecomendationPage = (pageIdx, models) => {
        let recomendationLinesOnPage = '';
        models.forEach(model => {
            recomendationLinesOnPage += `<div class="specification-line line-small">
                                            <div class="specification-line-cell left"><p>${model.recommendationPosition}</p></div>
                                            <div class="specification-line-cell">
                                                <div class="naming-wrapper">
                                                    <p class="description">${model.recommendationModel}</p>
                                                </div>
                                            </div>
                                            <div class="specification-line-cell"><p>${model.recommendationCount}</p></div>
                                            <div class="specification-line-cell left"><p>${model.recommendationText}</p></div>
                                        </div>`;
        });
        document.querySelector(`#recommendationsWrapper-${pageIdx}`).insertAdjacentHTML('beforeend', recomendationLinesOnPage);
    }
    renderCharacteristicsSpecificationChapter = (obj, pageNumber, subChapterNum, template) => {
        this.contentsHeaders.characteristicsHeader = pageNumber;
        this.contentsNum.characteristicsHeader = subChapterNum;
        let footer = this.createFooter(pageNumber, template);
        this.printContainer.insertAdjacentHTML('beforeend', `<div id="CharacteristicsSpecification" class="body-container specification">
                                                                            <div class="specification-wrapper">
                                                                                <div class="specification-header small">
                                                                                    <div class="first-number">${subChapterNum}</div>
                                                                                    <div class="first-header-name">Характеристики системы</div>
                                                                                </div>
                                                                                <div class="characteristic-wrapper">
                                                                                    <div class="characteristic-block">
                                                                                        <div class="characteristic-name">Мощностные характеристики системы</div>
                                                                                        <div class="characteristic-description">
                                                                                            <p>Общая потребляемая мощность, Вт</p>
                                                                                            <p>${obj.powerConsumption}</p>
                                                                                        </div>
                                                                                        <div class="characteristic-description">
                                                                                            <p>Общая выходная мощность, Вт</p>
                                                                                            <p>${obj.maxPower}</p>
                                                                                        </div>
                                                                                        <div class="characteristic-description">
                                                                                            <p>Общая мощность громкоговорителей, Вт</p>
                                                                                            <p>${obj.ratedPowerSpeaker}</p>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="characteristic-block">
                                                                                        <div class="characteristic-name">Массогабаритные характеристики<br/>оборудования по спецификации</div>
                                                                                        <div class="characteristic-description">
                                                                                            <p>Общая высота, U</p>
                                                                                            <p>${obj.unitModel}</p>
                                                                                        </div>
                                                                                        <div class="characteristic-description">
                                                                                            <p>Масса брутто, кг</p>
                                                                                            <p>${obj.mass}</p>
                                                                                        </div>
                                                                                        <div class="characteristic-description">
                                                                                            <p>Объем с учетом упаковки, м3</p>
                                                                                            <p>${obj.size}</p>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                            <div class="specification-footer">
                                                                                ${footer}
                                                                            </div>
                                                                        </div>`);
        pageNumber++;
        return pageNumber;
    }
    renderEquipmentChapter = (models, pageNumber, template) => {
        this.contentsHeaders.equipmentsHeader = pageNumber;
        let footer = this.createFooter(pageNumber);
        pageNumber++;
        this.createEquipmentChapter(template);
        models.forEach(model => {
            pageNumber++;
            this.createModelDescriptionPage(model);
        });
        return pageNumber;
    }
    createEquipmentChapter = (template) => {
        if (+template === 1) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="appendix" class="body-container start">
                                                                                <div class="start-header">
                                                                                    <img class="start-arstel" src="../../images/kpischet/ARSTEL.png" alt="arstel">
                                                                                    <img class="start-interm" src="../../images/kpischet/Inter-M.png" alt="inter-m">
                                                                                </div>
                                                                                <div class="center">
                                                                                    <div class="start-info">
                                                                                        <h1 class="start-header-commerce">Описание оборудования</h1>
                                                                                        <div class="appendix-p">Приложение к коммерческому<br/>предложению</div>
                                                                                    </div>
                                                                                    <div class="start-photo-block">
                                                                                        <img class="start-photo" src="../../images/kpischet/models/pmu60n.png" alt="equipment">
                                                                                    </div>
                                                                                </div>
                                                                            </div>`);
        } else if (+template === 13) {
            this.printContainer.insertAdjacentHTML('beforeend', `<div id="appendix" class="body-container start">
                                                                                <div class="start-header">
                                                                                    <img class="start-arstel" src="../../images/kpischet/ARSTEL.png" alt="arstel">
                                                                                    <div class="right-block-prof" style="display: flex; flex-direction: column; align-items: flex-end;">
                                                                                        <div class="interm-affa">
                                                                                            <img style="margin-right: 10px; margin-top: 2mm; height: 10mm;" src="../../images/Affa_logo.png" alt="affa">
                                                                                            <img class="start-interm" style="height: 8mm; margin-top: 0; margin-bottom: 1.7mm;" src="../../images/kpischet/Inter-M.png" alt="inter-m">
                                                                                        </div>
                                                                                        <div style="text-transform: uppercase; font-size: 2.5mm; text-align: right; max-width: 250px; line-height: 3mm;">
                                                                                            Профессиональные акустические ситемы<br/>устройства обработки и усиления звука
                                                                                        </div>
                                                                                    </div>
                                                                                </div>
                                                                                <div class="center">
                                                                                    <div class="start-info">
                                                                                        <h1 class="start-header-commerce">Описание оборудования</h1>
                                                                                        <div class="appendix-p">Приложение к коммерческому<br/>предложению</div>
                                                                                    </div>
                                                                                    <div class="start-photo-block">
                                                                                        <img class="start-photo" src="../../images/kpischet/models/pmu60n.png" alt="equipment">
                                                                                    </div>
                                                                                </div>
                                                                            </div>`);
        }
    }
    createModelDescriptionPage = (model) => {
        this.printContainer.insertAdjacentHTML('beforeend', `<div class="body-container">
                                                                                <div class="appendix">
                                                                                    <div class="appendix-wrapper">
                                                                                        <div class="appendix-header-block">
                                                                                            <div class="appendix-header-wrapper">
                                                                                                <div class="appendix-header-name">${model.name_seo}</div>
                                                                                                <div class="appendix-header-description">${model.name_kp}</div>
                                                                                            </div>
                                                                                            <div class="appendix-img-wrapper">
                                                                                                <img class="appendix-img" src="../files/Models/PhotoForPDF/${model.id}/${model.img_kp}" alt="">
                                                                                            </div>
                                                                                        </div>
                                                                                        <div class="appendix-middle-block">
                                                                                            <div class="appendix-middle-wrapper">
                                                                                                <div class="appendix-middle-header">Описание</div>
                                                                                                <div class="appendix-middle-description">
                                                                                                    ${model.description_kp}
                                                                                                </div>
                                                                                            </div>
                                                                                            <div class="appendix-middle-wrapper">
                                                                                                <div class="appendix-middle-header">Особенности</div>
                                                                                                <ul id="model-specials-${model.id}" class="appendix-middle-description max"></ul>
                                                                                            </div>
                                                                                        </div>
                                                                                        <div class="appendix-bottom-block">
                                                                                            <div class="appendix-middle-wrapper">
                                                                                                <div class="appendix-middle-header">Технические характеристики</div>
                                                                                                <div class="appendix-bottom-description">
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Тип</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">Количество каналов</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">Номинальная мощность на канал на нагрузке 8/4/2 Ом, Вт</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">в мостовом режиме на нагрузке 8/4 Ом, Вт</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">Частотная характеристика (1 Вт, ±2дБб 8 Ом), Гц</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">Коэффицент нелинейных искажений, %</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">Отношение сигнал/шум, дБ</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">Чувствительность линейного входа, В</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">DSP процессор (разрядность/частота дискретизации)</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px;">ЦАП/АЦП (разрядность/частота дискретизации)</p><p></p></div>
                                                                                                </div>
                                                                                            </div>
                                                                                            <div class="appendix-middle-wrapper">
                                                                                                <div class="appendix-middle-header"></div>
                                                                                                <div class="appendix-bottom-description">
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Напряжение питания</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line" style="height: 10mm;"><p style="max-width: 320px">Потребляемая мощность при 1/8 от нормальной мощности в режиме стерео на нагрузке 8/4/2 Ом, Вт</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">в мостовом режиме на нагрузке 8/4 Ом, Вт</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Диапазон рабочих температур, °C</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Отношение сигнал/шум, дБ</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Количество установочных мест, юнит</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Масса нетто, кг</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Габаритные размеры (Ш,В,Г), мм</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Масса с упаковкой, кг</p><p></p></div>
                                                                                                    <div class="appendix-bottom-description-line"><p style="max-width: 320px">Габаритные размеры упаковки (Ш,В,Г), мм</p><p></p></div>
                                                                                                </div>
                                                                                            </div>
                                                                                        </div>
                                                                                    </div>
                                                                                    <div class="appendix-left"><p></p></div>
                                                                                    <!--<div class="appendix-left"><p>Усилители мощности Inter-M</p></div>-->
                                                                                </div>
                                                                            </div>`);
        if (model.specials.length > 0 && model.specials) {
            model.specials.forEach(special => {
                document.querySelector(`#model-specials-${model.id}`).insertAdjacentHTML('beforeend', `<li class="model-special">${special.special_name}</li>`);
            })
        }
    }
    clearContentsChapter = () => {
        this.contentsHeaders = {
            peculiarityHeader: 0,
            choiceHeader: 0,
            schemeHeader: 0,
            placingHeader: 0,
            acousticHeader: 0,
            reverbHeader: 0,
            directSplHeader: 0,
            totalSplHeader: 0,
            stiHeader: 0,
            alconsHeader: 0,
            specificationHeader: 0,
            recomendationsHeader: 0,
            characteristicsHeader: 0,
            equipmentsHeader: 0,
        };
        this.contentsNum = {
            peculiarityHeader: 0,
            choiceHeader: 0,
            schemeHeader: 0,
            placingHeader: 0,
            acousticHeader: 0,
            reverbHeader: 0,
            directSplHeader: 0,
            totalSplHeader: 0,
            stiHeader: 0,
            alconsHeader: 0,
            specificationHeader: 0,
            recomendationsHeader: 0,
            characteristicsHeader: 0,
            equipmentsHeader: 0,
        }
        this.firstChapterLink.classList.remove('hidden');
        this.secondChapterLink.classList.remove('hidden');
        this.structSubchapterLink.classList.remove('hidden');
        this.placementSubchapterLink.classList.remove('hidden');
        this.acousticSubchapterLink.classList.remove('hidden');
        this.reverbSubchapterLink.classList.remove('hidden');
        this.directSplSubchapterLink.classList.remove('hidden');
        this.totalSplSubchapterLink.classList.remove('hidden');
        this.stiSubchapterLink.classList.remove('hidden');
        this.alconsSubchapterLink.classList.remove('hidden');
        this.thirdChapterLink.classList.remove('hidden');
        this.recommendationsChapterLink.classList.remove('hidden');
        this.characteristicsSpecificationLink.classList.remove('hidden');
        this.appendixLink.classList.remove('hidden');
    }
    renderTableOfContentsChapter = (template) => {
        this.firstChapterLink.querySelector('.line-num').textContent =  this.contentsNum.peculiarityHeader;
        if (this.contentsHeaders.peculiarityHeader) {
            if (this.contentsHeaders.peculiarityHeader < 10) {
                this.firstChapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.peculiarityHeader;
            } else {
                this.firstChapterLink.querySelector('.line-page').textContent = this.contentsHeaders.peculiarityHeader;
            }
        } else {
            this.firstChapterLink.classList.add('hidden');
        }

        if (template == 1) {
            this.secondChapterLink.querySelector('.line-num').textContent =  this.contentsNum.choiceHeader;
            if (this.contentsHeaders.choiceHeader) {
                if (this.contentsHeaders.choiceHeader < 10) {
                    this.secondChapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.choiceHeader;
                } else {
                    this.secondChapterLink.querySelector('.line-page').textContent = this.contentsHeaders.choiceHeader;
                }
                this.secondChapterLink.classList.remove('hidden');
                this.secondChapterProfLink.classList.add('hidden');
            } else {
                this.secondChapterLink.classList.add('hidden');
                this.secondChapterProfLink.classList.add('hidden');
            }
        } else if (template == 13) {
            this.secondChapterProfLink.querySelector('.line-num').textContent =  this.contentsNum.choiceHeader;
            if (this.contentsHeaders.choiceHeader) {
                if (this.contentsHeaders.choiceHeader < 10) {
                    this.secondChapterProfLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.choiceHeader;
                } else {
                    this.secondChapterProfLink.querySelector('.line-page').textContent = this.contentsHeaders.choiceHeader;
                }
                this.secondChapterLink.classList.add('hidden');
                this.secondChapterProfLink.classList.remove('hidden');
            } else {
                this.secondChapterLink.classList.add('hidden');
                this.secondChapterProfLink.classList.add('hidden');
            }
        }

        this.structSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.schemeHeader;
        if (this.contentsHeaders.schemeHeader) {
            if (this.contentsHeaders.schemeHeader < 10) {
                this.structSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.schemeHeader;
            } else {
                this.structSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.schemeHeader;
            }
        } else {
            this.structSubchapterLink.classList.add('hidden');
        }

        this.placementSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.placingHeader;
        if (this.contentsHeaders.placingHeader) {
            if (this.contentsHeaders.placingHeader < 10) {
                this.placementSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.placingHeader;
            } else {
                this.placementSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.placingHeader;
            }
        } else {
            this.placementSubchapterLink.classList.add('hidden');
        }

        this.acousticSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.acousticHeader;
        if (this.contentsHeaders.acousticHeader) {
            if (this.contentsHeaders.acousticHeader < 10) {
                this.acousticSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.acousticHeader;
            } else {
                this.acousticSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.acousticHeader;
            }
        } else {
            this.acousticSubchapterLink.classList.add('hidden');
        }

        this.reverbSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.reverbHeader;
        if (this.contentsHeaders.reverbHeader) {
            if (this.contentsHeaders.reverbHeader < 10) {
                this.reverbSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.reverbHeader;
            } else {
                this.reverbSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.reverbHeader;
            }
        } else {
            this.reverbSubchapterLink.classList.add('hidden');
        }

        this.directSplSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.directSplHeader;
        if (this.contentsHeaders.directSplHeader) {
            if (this.contentsHeaders.directSplHeader < 10) {
                this.directSplSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.directSplHeader;
            } else {
                this.directSplSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.directSplHeader;
            }
        } else {
            this.directSplSubchapterLink.classList.add('hidden');
        }

        this.totalSplSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.totalSplHeader;
        if (this.contentsHeaders.totalSplHeader) {
            if (this.contentsHeaders.totalSplHeader < 10) {
                this.totalSplSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.totalSplHeader;
            } else {
                this.totalSplSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.totalSplHeader;
            }
        } else {
            this.totalSplSubchapterLink.classList.add('hidden');
        }

        this.stiSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.stiHeader;
        if (this.contentsHeaders.stiHeader) {
            if (this.contentsHeaders.stiHeader < 10) {
                this.stiSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.stiHeader;
            } else {
                this.stiSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.stiHeader;
            }
        } else {
            this.stiSubchapterLink.classList.add('hidden');
        }

        this.alconsSubchapterLink.querySelector('.line-num').textContent =  this.contentsNum.alconsHeader;
        if (this.contentsHeaders.alconsHeader) {
            if (this.contentsHeaders.alconsHeader < 10) {
                this.alconsSubchapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.alconsHeader;
            } else {
                this.alconsSubchapterLink.querySelector('.line-page').textContent = this.contentsHeaders.alconsHeader;
            }
        } else {
            this.alconsSubchapterLink.classList.add('hidden');
        }

        this.thirdChapterLink.querySelector('.line-num').textContent =  this.contentsNum.specificationHeader;
        if (this.contentsHeaders.specificationHeader < 10) {
            this.thirdChapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.specificationHeader;
        } else {
            this.thirdChapterLink.querySelector('.line-page').textContent = this.contentsHeaders.specificationHeader;
        }

        this.recommendationsChapterLink.querySelector('.line-num').textContent =  this.contentsNum.recomendationsHeader;
        if (this.contentsHeaders.recomendationsHeader) {
            if (this.contentsHeaders.recomendationsHeader < 10) {
                this.recommendationsChapterLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.recomendationsHeader;
            } else {
                this.recommendationsChapterLink.querySelector('.line-page').textContent = this.contentsHeaders.recomendationsHeader;
            }
        } else {
            this.recommendationsChapterLink.classList.add('hidden');
        }

        this.characteristicsSpecificationLink.querySelector('.line-num').textContent =  this.contentsNum.characteristicsHeader;
        if (this.contentsHeaders.characteristicsHeader < 10) {
            this.characteristicsSpecificationLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.characteristicsHeader;
        } else {
            this.characteristicsSpecificationLink.querySelector('.line-page').textContent = this.contentsHeaders.characteristicsHeader;
        }

        if (this.contentsHeaders.equipmentsHeader) {
            if (this.contentsHeaders.equipmentsHeader < 10) {
                this.appendixLink.querySelector('.line-page').textContent = '0' + this.contentsHeaders.equipmentsHeader;
            } else {
                this.appendixLink.querySelector('.line-page').textContent = this.contentsHeaders.equipmentsHeader;
            }
        } else {
            this.appendixLink.classList.add('hidden');
        }
    }
}

class Printable extends Templates {
    constructor(editPDF) {
        super();
        this.editPDF = editPDF;
        this.printBtn.addEventListener('click', () => {
            this.preparationForPrinting().then();
        });
    }
    pages = 2;
    сhapterNum = 1;
    subChapterNum = 1.1;
    printBtn = document.querySelector('.print-btn');
    printBtns = document.querySelector('.print-btns');
    editFieldsWrapper = document.querySelector('.edit-fields-wrapper');
    printContainer = document.querySelector('.print-container');
    bodyContainers = Array.from(document.querySelectorAll('.body-container'));
    ractiveContainer = document.querySelector('.js-screen-generation-pdf');
    preparationForPrinting = async () => {
        await this.getInfoFromEditContainer();
        this.print();
    }
    getInfoFromEditContainer = async () => {
        this.infoPDF = await this.editPDF.collectInfo();
        console.log(this.infoPDF);
    }
    print = () => {
        //this.printContainer.classList.remove('hidden');
        this.insertInfoPDF();
        this.prepareEnviromentDOM();
        setTimeout(() => {
            //window.print();
            this.prepareEnviromentDOMBack();
        },0);
    }
    prepareEnviromentDOM = () => {
        this.printBtns.classList.add('hidden');
        this.editFieldsWrapper.classList.add('hidden');
        this.ractiveContainer.classList.add('pb0');
        this.bodyContainers.forEach(container => {
            container.classList.add('hide-outline');
        });
    }
    prepareEnviromentDOMBack = () => {
        this.printBtns.classList.remove('hidden');
        this.editFieldsWrapper.classList.remove('hidden');
        this.ractiveContainer.classList.remove('pb0');
        //this.printContainer.classList.add('hidden');
        this.bodyContainers.forEach(container => {
            container.classList.remove('hide-outline');
        });
    }
    insertInfoPDF = () => {
        this.clearDocument();
        this.insertTitleChapterInfo();
        this.insertPeculiarityChapterInfo();
        this.insertChoiceChapterInfo();
        this.insertSpecificationChapterInfo();
        this.insertEquipmentChapterInfo();
        this.insertTableOfContentsChapterInfo();
    }
    clearDocument = () => {
        this.pages = 2;
        this.сhapterNum = 1;
        this.subChapterNum = 1.1;
        Array.from(this.printContainer.children).forEach(chapter => {
            if (chapter.id !== 'start' && chapter.id !== 'contents') {
                chapter.remove();
            }
        });
        this.clearContentsChapter();
    }
    insertTitleChapterInfo = () => {
        this.pages++;
        const chapter = this.infoPDF.titleChapter;

        const numberAndDate = this.printContainer.querySelector('#numberAndDate');
        const fioPrint = this.printContainer.querySelector('#fio_print');
        const jobTitleAndOrganization = this.printContainer.querySelector('#jobTitleAndOrganization');
        const addressPrint = this.printContainer.querySelector('#address_print');
        const objectPrint = this.printContainer.querySelector('#object_print');
        const fioManagerPrint = this.printContainer.querySelector('#fio_manager_print');
        const managerOccupyPrint = this.printContainer.querySelector('#manager_occupy_print');
        const telPrint = this.printContainer.querySelector('#tel_print');
        const mailPrint = this.printContainer.querySelector('#mail_print');

        numberAndDate.textContent = `Исх. № ${chapter.kpId} от ${chapter.date} г.`;
        fioPrint.textContent = `${chapter.fio}`;
        jobTitleAndOrganization.textContent = `${chapter.jobTitle} ${chapter.organization}`;
        addressPrint.textContent = `${chapter.address}`;
        objectPrint.textContent = `${chapter.object}`;
        fioManagerPrint.textContent = `${chapter.fio_manager}`;
        managerOccupyPrint.textContent = `${chapter.occupy_manager}`;
        telPrint.textContent = `тел: ${chapter.tel_manager}`;
        mailPrint.textContent = `e-mail: ${chapter.email_manager}`;
    }
    insertPeculiarityChapterInfo = () => {
        if (this.infoPDF.extraChapters.isSpecialOn) {
            this.pages = this.renderPeculiarityChapter(this.infoPDF.peculiarityChapter, this.pages, this.сhapterNum, this.infoPDF.template);
            this.сhapterNum++;
            this.subChapterNum++;
        }
    }
    insertChoiceChapterInfo = () => {
        if (this.infoPDF.extraChapters.isChoiceOn) {
            this.pages = this.renderChoiceChapter(this.infoPDF.choiceChapter, this.pages, this.сhapterNum, this.infoPDF.template);
            if (+this.infoPDF.template === 1) {
                if (this.infoPDF.choiceChapter.schemeImg) {
                    this.pages = this.renderSchemeChapter(this.infoPDF.choiceChapter.schemeImgName, this.pages, this.subChapterNum);
                    this.subChapterNum = (+this.subChapterNum + 0.1).toFixed(1);
                }
                if (this.infoPDF.choiceChapter.placingImg) {
                    this.pages = this.renderPlacingChapter(this.infoPDF.choiceChapter.placingImgName, this.pages, this.subChapterNum);
                }
            } else if (+this.infoPDF.template === 13) {
                let choiceChapter = this.infoPDF.choiceChapter;
                let pagesProf = this.pages;
                let imgCount = 1;
                let numbersOnPagesProf = {
                    pagesProf: this.pages,
                    imgCount: 1,
                }
                if (choiceChapter.acousticImg1 || choiceChapter.acousticImg2 || choiceChapter.acousticTextarea) {
                    numbersOnPagesProf = this.renderAcousticChapter({
                        acousticImg1: choiceChapter.acousticImg1,
                        acousticImg2: choiceChapter.acousticImg2,
                        acousticImgName1: choiceChapter.acousticImgName1,
                        acousticImgName2: choiceChapter.acousticImgName2,
                        acousticTextarea: choiceChapter.acousticTextarea,
                    }, numbersOnPagesProf.pagesProf,
                        this.subChapterNum,
                        this.infoPDF.template,
                        this.infoPDF.kpId,
                        numbersOnPagesProf.imgCount);
                    this.subChapterNum = (+this.subChapterNum + 0.1).toFixed(1);
                }
                if (choiceChapter.reverbImg || choiceChapter.reverbTextarea) {
                    numbersOnPagesProf = this.renderReverbChapter({
                        reverbImg: choiceChapter.reverbImg,
                        reverbImgName: choiceChapter.reverbImgName,
                        reverbTextarea: choiceChapter.reverbTextarea,
                    }, numbersOnPagesProf.pagesProf,
                        this.subChapterNum,
                        this.infoPDF.template,
                        this.infoPDF.kpId,
                        numbersOnPagesProf.imgCount);
                    this.subChapterNum = (+this.subChapterNum + 0.1).toFixed(1);
                }
                if (choiceChapter.directSplImg1 || choiceChapter.directSplImg2 || choiceChapter.directSplTextarea) {
                    numbersOnPagesProf = this.renderDirectSplChapter({
                        directSplImg1: choiceChapter.directSplImg1,
                        directSplImg2: choiceChapter.directSplImg2,
                        directSplImgName1: choiceChapter.directSplImgName1,
                        directSplImgName2: choiceChapter.directSplImgName2,
                        directSplTextarea: choiceChapter.directSplTextarea,
                    }, numbersOnPagesProf.pagesProf,
                        this.subChapterNum,
                        this.infoPDF.template,
                        this.infoPDF.kpId,
                        numbersOnPagesProf.imgCount);
                    this.subChapterNum = (+this.subChapterNum + 0.1).toFixed(1);
                }
                if (choiceChapter.totalSplImg || choiceChapter.totalSplTextarea) {
                    numbersOnPagesProf = this.renderTotalSplChapter({
                        totalSplImg: choiceChapter.totalSplImg,
                        totalSplImgName: choiceChapter.totalSplImgName,
                        totalSplTextarea: choiceChapter.totalSplTextarea,
                    }, numbersOnPagesProf.pagesProf,
                        this.subChapterNum,
                        this.infoPDF.template,
                        this.infoPDF.kpId,
                        numbersOnPagesProf.imgCount);
                    this.subChapterNum = (+this.subChapterNum + 0.1).toFixed(1);
                }
                if (choiceChapter.stiImg1 || choiceChapter.stiImg2 || choiceChapter.stiTextarea) {
                    numbersOnPagesProf = this.renderStiChapter({
                        stiImg1: choiceChapter.stiImg1,
                        stiImg2: choiceChapter.stiImg2,
                        stiImgName1: choiceChapter.stiImgName1,
                        stiImgName2: choiceChapter.stiImgName2,
                        stiTextarea: choiceChapter.stiTextarea,
                    }, numbersOnPagesProf.pagesProf,
                        this.subChapterNum,
                        this.infoPDF.template,
                        this.infoPDF.kpId,
                        numbersOnPagesProf.imgCount);
                    this.subChapterNum = (+this.subChapterNum + 0.1).toFixed(1);
                }
                if (choiceChapter.alconsImg1 || choiceChapter.alconsImg2 || choiceChapter.alconsTextarea) {
                    numbersOnPagesProf = this.renderAlconsChapter({
                        alconsImg1: choiceChapter.alconsImg1,
                        alconsImg2: choiceChapter.alconsImg2,
                        alconsImgName1: choiceChapter.alconsImgName1,
                        alconsImgName2: choiceChapter.alconsImgName2,
                        alconsTextarea: choiceChapter.alconsTextarea,
                    }, numbersOnPagesProf.pagesProf,
                        this.subChapterNum,
                        this.infoPDF.template,
                        this.infoPDF.kpId,
                        numbersOnPagesProf.imgCount);
                    this.subChapterNum = (+this.subChapterNum + 0.1).toFixed(1);
                }
                if (choiceChapter.conclusionsTextarea1) {
                    numbersOnPagesProf = this.renderConclusions({
                        conclusionsTextarea1: choiceChapter.conclusionsTextarea1,
                        conclusionsTextarea2: choiceChapter.conclusionsTextarea2,
                    }, numbersOnPagesProf.pagesProf,
                        this.subChapterNum,
                        this.infoPDF.template,
                        this.infoPDF.kpId,
                        numbersOnPagesProf.imgCount);
                }
                this.pages = numbersOnPagesProf.pagesProf;
            }
            this.сhapterNum++;
            this.subChapterNum = this.сhapterNum + 0.1;
        }
    }
    insertSpecificationChapterInfo = () => {
        this.pages = this.renderSpecificationChapter(this.infoPDF.specificationChapter.modelsExtra, this.infoPDF.specificationChapter.sum, this.pages, this.сhapterNum, this.infoPDF.titleChapter.currency, this.infoPDF.template);
        if (this.infoPDF.extraChapters.isRecommendationsOn) {
            this.pages = this.renderRecomendationChapter(this.infoPDF.specificationChapter.recomendations, this.pages, this.subChapterNum, this.infoPDF.template);
            this.subChapterNum += 0.1;
        }
        this.pages = this.renderCharacteristicsSpecificationChapter(this.infoPDF.specificationChapter, this.pages, this.subChapterNum, this.infoPDF.template);
    }
    insertEquipmentChapterInfo = () => {
        if (this.infoPDF.extraChapters.isEquipmentOn) {
            this.pages = this.renderEquipmentChapter(this.infoPDF.specificationChapter.modelsExtra, this.pages, this.infoPDF.template);
        }
    }
    insertTableOfContentsChapterInfo = () => {
        this.renderTableOfContentsChapter(this.infoPDF.template);
    }
}

class ServerInfo {
    constructor(kpId) {
        this.kpId = kpId;
    }
    getInfoFromServer = async () => {
        self = this;
        const response = await fetch(`http://zend2.arstel.su/kpischet/infoToPrint?bid_id=${this.kpId}`)
            .then(res => res.json())
            .then(res => {
                console.log(res)
                self.titleInfo = res.titleInfo;
                self.specialsInfo = res.specialsInfo;
                self.choiceInfo = res.choiceInfo;

                self.schemeInfo = res.schemeInfo;
                self.placingInfo = res.placingInfo;

                self.schemesInfo = res.schemesInfo;
                self.placingsInfo = res.placingsInfo;

                self.recomendarionInfo = res.recomendarionInfo;

                self.acousticInfo = res.acousticInfo;
                self.reverbInfo = res.reverbInfo;
                self.directSplInfo = res.directSplInfo;
                self.totalSplInfo = res.totalSplInfo;
                self.stiInfo = res.stiInfo;
                self.alconsInfo = res.alconsInfo;
                self.conclusionsInfo = res.conclusionsInfo;
            });

    }
    saveUpdateInfo = async (info) => {
        console.log(info)
        await fetch(`http://zend2.arstel.su/kpischet/saveInfoToPrint`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json;charset=utf-8'
            },
            body: JSON.stringify(info),
        });
    }
}

class EditPDF extends ServerInfo {
    constructor(infoFromModelsObj) {
        super(kpId);
        this.sum = {
            dollar: '',
            euro: '',
            rub: ''
        }
        this.models = infoFromModelsObj;
        this.getInfoFromServer().then(r => {
            this.extraChapters = {
                isSpecialOn: false,
                isChoiceOn: false,
                isRecommendationsOn: false,
                isEquipmentOn: false,
            };
            this.specialNumber = 1;
            this.recommendationsNumber = 1;
            this.defineVariablesDOM();
            this.createListeners();
            this.pasteInfoInFields();
        });
    }
    /* + заполнение полей */
    pasteInfoInFields = () => {
        this.pasteTitleChapterInfo();
        this.pastePeculiarityChapterInfo();
        this.pasteChioseChapterInfo();
        this.pasteSpecificationChapterInfo();
    }
    pasteTitleChapterInfo = () => {
        // Раздел
        this.titleChapter = document.querySelector('.title');
        // Элементы раздела
        this.fio = this.titleChapter.querySelector('#fio');
        this.jobTitle = this.titleChapter.querySelector('#job-title');
        this.organization = this.titleChapter.querySelector('#organization');
        this.address = this.titleChapter.querySelector('#address');
        this.object = this.titleChapter.querySelector('#object');
        this.currencyWrapper = this.titleChapter.querySelector('.currency-wrapper');
        // Вставка информации в элементы раздела
        this.fio.value = this.titleInfo.contact_name;
        this.jobTitle.value = this.titleInfo.contact_occupy;
        this.organization.value = this.titleInfo.org_name;
        this.address.value = this.titleInfo.address;
        this.object.value = this.titleInfo.object;
        Array.from(this.currencyWrapper.children).forEach(item => {
            item.children[0].checked = false;
        });
        switch (this.titleInfo.currency) {
            case 0:
                this.currencyWrapper.children[0].children[0].checked = true;
                break;
            case 1:
                this.currencyWrapper.children[1].children[0].checked = true;
                break;
            case 2:
                this.currencyWrapper.children[2].children[0].checked = true;
                break;
        }
    }
    pastePeculiarityChapterInfo = () => {
        // Раздел
        this.peculiarityChapter = document.querySelector('.special');
        // Элементы раздела
        this.peculiaritiesBody = this.peculiarityChapter.querySelector('#specials');
        // Вставка информации в элементы раздела
        if (this.specialsInfo.length > 0) {
            this.specialsInfo.forEach((special) => {
                this.peculiaritiesBody.insertAdjacentHTML('beforeend', `<div class="special-line">
                                                                                        <p class="special-number">${special.specials_position}.</p>
                                                                                        <textarea name="special-textarea" cols="10" rows="5" class="special-textarea">${special.specials_text}</textarea>
                                                                                  </div>`);
                this.specialNumber = special.specials_position;
            });
        } else {
            this.peculiaritiesBody.insertAdjacentHTML('beforeend', `<div class="special-line">
                                                                                        <p class="special-number">1.</p>
                                                                                        <textarea name="special-textarea" cols="10" rows="2" class="special-textarea"></textarea>
                                                                                  </div>`);
        }
    }
    pasteChioseChapterInfo = () => {
        // Раздел
        if (+this.template === 1) {
            this.choiceChapter = document.querySelector('.choice-prof');
            this.pasteProfSoundChapters();
        } else if (+this.template === 13) {
            this.choiceChapter = document.querySelector('.choice-trans');
        } else {
            this.choiceChapter = null;
        }
        this.schemeChapter = document.querySelector('.scheme');
        this.placingChapter = document.querySelector('.placing');
        if (this.choiceChapter) {
            // Элементы раздела
            this.choiceSelect = this.choiceChapter.querySelector('.choice-select');
            this.choiceText = this.choiceChapter.querySelector('.trans-choice-textarea');
            this.choiceTextAcoustic = this.choiceChapter.querySelector('.acoustic-choice-textarea');
            this.schemeSelect = this.schemeChapter.querySelector('.scheme-select');
            this.placingSelect = this.placingChapter.querySelector('.placing-select');
            // Вставка информации в элементы раздела
            this.choiceSelect.value = 0;
            if (this.choiceText) {
                this.choiceText.textContent = this.choiceInfo.modifiedText;
            }
            this.schemesInfo.forEach(item => {
                this.schemeSelect.insertAdjacentHTML('beforeend', `<option id="scheme_option-${item.id}" value="${item.id}~${item.scheme_img}">${item.scheme_name}</option>`);
                if (this.schemeInfo.length > 0 && this.schemeInfo[0].id === item.id) {
                    this.schemeSelect.value = `${this.schemeInfo[0].id}~${this.schemeInfo[0].scheme_img}`;
                }
            });
            this.placingsInfo.forEach(item => {
                this.placingSelect.insertAdjacentHTML('beforeend', `<option id="placing_option-${item.id}" value="${item.id}~${item.placing_img}">${item.placing_name}</option>`);
                if (this.placingInfo.length > 0 && this.placingInfo[0].id === item.id) {
                    this.placingSelect.value = `${this.placingInfo[0].id}~${this.placingInfo[0].placing_img}`;
                }
            });
        }
    }
    pasteProfSoundChapters = () => {
        //Разделы
        this.acousticChapter = document.querySelector('.acoustic');
        this.reverbChapter = document.querySelector('.reverb');
        this.directSplChapter = document.querySelector('.direct-spl');
        this.totalSplChapter = document.querySelector('.total-spl');
        this.stiChapter = document.querySelector('.sti');
        this.alconsChapter = document.querySelector('.alcons');
        this.conclusionsChapter = document.querySelector('.conclusions');

        //Элементы разделов
        this.acousticImgName1 = this.acousticChapter.querySelector('.acoustic-img-name-new-1');
        this.acousticImgName2 = this.acousticChapter.querySelector('.acoustic-img-name-new-2');
        this.acousticImg1 = this.acousticChapter.querySelector('.acoustic-img-1-name');
        this.acousticImg2 = this.acousticChapter.querySelector('.acoustic-img-2-name');
        this.acousticTextarea = this.acousticChapter.querySelector('.acoustic-textarea');

        this.reverbImgName = this.reverbChapter.querySelector('.reverb-img-name-new');
        this.reverbImg = this.reverbChapter.querySelector('.reverb-img-name');
        this.reverbTextarea = this.reverbChapter.querySelector('.reverb-textarea');

        this.directSplImgName1 = this.directSplChapter.querySelector('.direct-spl-img-name-new-1');
        this.directSplImgName2 = this.directSplChapter.querySelector('.direct-spl-img-name-new-2');
        this.directSplImg1 = this.directSplChapter.querySelector('.direct-spl-img-1-name');
        this.directSplImg2 = this.directSplChapter.querySelector('.direct-spl-img-2-name');
        this.directSplTextarea = this.directSplChapter.querySelector('.direct-spl-textarea');

        this.totalSplImgName = this.totalSplChapter.querySelector('.total-spl-img-name-new');
        this.totalSplImg = this.totalSplChapter.querySelector('.total-spl-img-name');
        this.totalSplTextarea = this.totalSplChapter.querySelector('.total-spl-textarea');

        this.stiImgName1 = this.stiChapter.querySelector('.sti-img-name-new-1');
        this.stiImgName2 = this.stiChapter.querySelector('.sti-img-name-new-2');
        this.stiImg1 = this.stiChapter.querySelector('.sti-img-1-name');
        this.stiImg2 = this.stiChapter.querySelector('.sti-img-2-name');
        this.stiTextarea = this.stiChapter.querySelector('.sti-textarea');

        this.alconsImgName1 = this.alconsChapter.querySelector('.alcons-img-name-new-1');
        this.alconsImgName2 = this.alconsChapter.querySelector('.alcons-img-name-new-2');
        this.alconsImg1 = this.alconsChapter.querySelector('.alcons-img-1-name');
        this.alconsImg2 = this.alconsChapter.querySelector('.alcons-img-2-name');
        this.alconsTextarea = this.alconsChapter.querySelector('.alcons-textarea');

        this.conclusionsTextarea1 = this.conclusionsChapter.querySelector('.conclusions-textarea-1');
        this.conclusionsTextarea2 = this.conclusionsChapter.querySelector('.conclusions-textarea-2');

        //Вставка информации в элементы раздела
        //acoustic
        if (this.acousticInfo.imgs) {
            if (this.acousticInfo.imgs[0]) {
                this.acousticImgName1.value = this.acousticInfo.imgs[0].acoustic_name;
                this.acousticImg1.textContent = this.acousticInfo.imgs[0].acoustic_img;
            }
            if (this.acousticInfo.imgs[1]) {
                this.acousticImgName2.value = this.acousticInfo.imgs[1].acoustic_name;
                this.acousticImg2.textContent = this.acousticInfo.imgs[1].acoustic_img;
            }
        }
        if (this.acousticInfo.text[0].pdf_acoustic_text) {
            this.acousticTextarea.value = this.acousticInfo.text[0].pdf_acoustic_text;
        }
        //reverb
        if (this.reverbInfo.img[0].pdf_reverb_img_name) {
            this.reverbImgName.value = this.reverbInfo.img[0].pdf_reverb_img_name;
            this.reverbImg.textContent = this.reverbInfo.img[0].pdf_reverb_img;
        }
        if (this.reverbInfo.text[0].pdf_reverb_text) {
            this.reverbTextarea.value = this.reverbInfo.text[0].pdf_reverb_text;
        }
        //direct spl
        if (this.directSplInfo.imgs) {
            if (this.directSplInfo.imgs[0]) {
                this.directSplImgName1.value = this.directSplInfo.imgs[0].direct_spl_name;
                this.directSplImg1.textContent = this.directSplInfo.imgs[0].direct_spl_img;
            }
            if (this.directSplInfo.imgs[1]) {
                this.directSplImgName2.value = this.directSplInfo.imgs[1].direct_spl_name;
                this.directSplImg2.textContent = this.directSplInfo.imgs[1].direct_spl_img;
            }
        }
        if (this.directSplInfo.text[0].pdf_direct_spl_text) {
            this.directSplTextarea.value = this.directSplInfo.text[0].pdf_direct_spl_text;
        }
        //total spl
        if (this.totalSplInfo.img[0].pdf_total_spl_img_name) {
            this.totalSplImgName.value = this.totalSplInfo.img[0].pdf_total_spl_img_name;
            this.totalSplImg.textContent = this.totalSplInfo.img[0].pdf_total_spl_img;
        }
        if (this.totalSplInfo.text[0].pdf_total_spl_text) {
            this.totalSplTextarea.value = this.totalSplInfo.text[0].pdf_total_spl_text;
        }
        //sti
        if (this.stiInfo.imgs) {
            if (this.stiInfo.imgs[0]) {
                this.stiImgName1.value = this.stiInfo.imgs[0].sti_name;
                this.stiImg1.textContent = this.stiInfo.imgs[0].sti_img;
            }
            if (this.stiInfo.imgs[1]) {
                this.stiImgName2.value = this.stiInfo.imgs[1].sti_name;
                this.stiImg2.textContent = this.stiInfo.imgs[1].sti_img;
            }
        }
        if (this.stiInfo.text[0].pdf_sti_text) {
            this.stiTextarea.value = this.stiInfo.text[0].pdf_sti_text;
        }
        //alcons
        if (this.alconsInfo.imgs) {
            if (this.alconsInfo.imgs[0]) {
                this.alconsImgName1.value = this.alconsInfo.imgs[0].alcons_name;
                this.alconsImg1.textContent = this.alconsInfo.imgs[0].alcons_img;
            }
            if (this.alconsInfo.imgs[1]) {
                this.alconsImgName2.value = this.alconsInfo.imgs[1].alcons_name;
                this.alconsImg2.textContent = this.alconsInfo.imgs[1].alcons_img;
            }
        }
        if (this.alconsInfo.text[0].pdf_alcons_text) {
            this.alconsTextarea.value = this.alconsInfo.text[0].pdf_alcons_text;
        }
        //conclusions
        if (this.conclusionsInfo.conclusions[0].pdf_conclusions_text) {
            this.conclusionsTextarea1.value = this.conclusionsInfo.conclusions[0].pdf_conclusions_text;
        }
        if (this.conclusionsInfo.conclusionsRecommendations[0].pdf_conclusions_recommendations_text) {
            this.conclusionsTextarea2.value = this.conclusionsInfo.conclusionsRecommendations[0].pdf_conclusions_recommendations_text;
        }
    }
    pasteSpecificationChapterInfo = () => {
        // Раздел
        this.specificChapter = document.querySelector('.recommendations');
        // Элементы раздела
        this.recommendationsLines = this.specificChapter.querySelector('.recommendations-lines');
        // Вставка информации в элементы раздела
        if (this.recomendarionInfo.length > 0) {
            this.recomendarionInfo.forEach((recomendation) => {
                this.recommendationsLines.insertAdjacentHTML('beforeend', `<div class="recommendations-line">
                                                                                        <p class="recommendations-number">${recomendation.recommendation_position}.</p>
                                                                                        <input class="recommendations-input" type="text" value="${recomendation.recommendation_model}"/>
                                                                                        <input class="recommendations-input" type="text" value="${recomendation.recommendation_count}"/>
                                                                                        <textarea name="recommendations-textarea" cols="10" rows="2" class="recommendations-textarea">${recomendation.recommendation_text}</textarea>
                                                                                    </div>`);
                this.recommendationsNumber = recomendation.recommendation_position;
            });
        } else {
            this.recommendationsLines.insertAdjacentHTML('beforeend', `<div class="recommendations-line">
                                                                                        <p class="recommendations-number">1.</p>
                                                                                        <input class="recommendations-input" type="text"/>
                                                                                        <input class="recommendations-input" type="text"/>
                                                                                        <textarea name="recommendations-textarea" cols="10" rows="2" class="recommendations-textarea"></textarea>
                                                                                    </div>`);
        }
    }
    /* - заполнение полей */
    /* + получение обновленной инфы из models-kpischet.js */
    //Суммы
    refreshSum = (obj) => {
        switch (obj.curs) {
            case 0:
                this.sum.dollar = obj.sum;
                break;
            case 1:
                this.sum.euro = obj.sum;
                break;
            case 2:
                this.sum.rub = obj.sum;
                break;
        }
    }
    //Модели
    refreshModels = (models) => {
        this.models = models;
    }
    //Цена одной модели
    refreshPriceModel = (obj) => {
        this.models.forEach((model, idx, arr) => {
            if (model.model_id === obj.el.model_id) {
                arr[idx].priceOne = obj.priceOne;
            }
        });
        //console.log(this.models)
    }
    //Цена одной модели * количество
    refreshPriceModelAllCount = (obj) => {
        this.models.forEach((model, idx, arr) => {
            if (model.model_id === obj.el.model_id) {
                arr[idx].priceAll = obj.priceAll;
            }
        });
    }
    //Общая высота
    refreshUnitModel = (obj) => {
        this.unitModel = obj.unitModel;
    }
    //Общая высота шкафов
    refreshUnitCabinet = (obj) => {
        this.unitCabinet = obj.unitCabinet;
    }
    //Мощность АС
    refreshRatedPowerSpeaker = (obj) => {
        this.ratedPowerSpeaker = obj.ratedPowerSpeaker;
    }
    //Масса
    refreshMass = (obj) => {
        this.mass = obj.mass;
    }
    //Объем
    refreshSize = (obj) => {
        this.size = obj.size;
    }
    //Потр. мощьность
    refreshPowerConsumption = (obj) => {
        this.powerConsumption = obj.powerConsumption;
    }
    //Вых. мощность
    refreshMaxPower = (obj) => {
        this.maxPower = obj.maxPower;
    }
    //Шаблон
    refreshTemplate = (template) => {
        this.template = template;
        this.renderChoiceChapterEdit();
    }
    renderChoiceChapterEdit = () => {
        if (+this.template === 1) {
            document.querySelector('.right-block-trans').classList.remove('hidden');
            document.querySelector('.right-block-prof').classList.add('hidden');

            document.querySelector('.columns').classList.remove('prof');

            document.querySelector('.choice-prof').classList.add('hidden');
            document.querySelector('.acoustic').classList.add('hidden');
            document.querySelector('.reverb').classList.add('hidden');
            document.querySelector('.direct-spl').classList.add('hidden');
            document.querySelector('.total-spl').classList.add('hidden');
            document.querySelector('.sti').classList.add('hidden');
            document.querySelector('.alcons').classList.add('hidden');
            document.querySelector('.conclusions').classList.add('hidden');

            document.querySelector('.choice-trans').classList.remove('hidden');
            document.querySelector('.scheme').classList.remove('hidden');
            document.querySelector('.placing').classList.remove('hidden');
        } else if (+this.template === 13) {
            document.querySelector('.right-block-trans').classList.add('hidden');
            document.querySelector('.right-block-prof').classList.remove('hidden');

            document.querySelector('.columns').classList.add('prof');

            document.querySelector('.choice-trans').classList.add('hidden');
            document.querySelector('.scheme').classList.add('hidden');
            document.querySelector('.placing').classList.add('hidden');

            document.querySelector('.choice-prof').classList.remove('hidden');
            document.querySelector('.acoustic').classList.remove('hidden');
            document.querySelector('.reverb').classList.remove('hidden');
            document.querySelector('.direct-spl').classList.remove('hidden');
            document.querySelector('.total-spl').classList.remove('hidden');
            document.querySelector('.sti').classList.remove('hidden');
            document.querySelector('.alcons').classList.remove('hidden');
            document.querySelector('.conclusions').classList.remove('hidden');
        }
    }
    /* - получение обновленной инфы из models-kpischet.js */
    /* + UX */
    defineVariablesDOM = () => {
        const editFieldsWrapper = document.querySelector('.edit-fields-wrapper');
        this.editFieldsWrapper = editFieldsWrapper;
        this.chapterCheckboxes = Array.from(editFieldsWrapper.querySelectorAll('.chapter-checkbox'));
        this.adderBtns = Array.from(editFieldsWrapper.querySelectorAll('.adder'));
        this.imgNewBtns = Array.from(editFieldsWrapper.querySelectorAll('.img-new'));
    }
    createListeners = () => {
        this.chapterCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('click', () => {this.activateChapter(checkbox);});
        });

        this.adderBtns.forEach(adderBtn => {
            adderBtn.addEventListener('click', () => {this.addLine(adderBtn);});
        });

        this.imgNewBtns.forEach(imgNewBtn => {
            imgNewBtn.addEventListener('change', () => {this.showFileName(imgNewBtn);});
        });

        document.querySelector('.save-print-info').addEventListener('click', () => {this.shareInfoToSave();});
    }
    activateChapter = (checkbox) => {
        let chapterName = '';
        switch (checkbox.id) {
            case 'isSpecialOn':
                chapterName = 'special';
                break;
            case 'isChoiceOn':
                if (+this.template === 1) {
                    chapterName = 'choice-trans';
                } else if (+this.template === 13) {
                    chapterName = 'choice-prof';
                }
                break;
            case 'isRecommendationsOn':
                chapterName = 'recommendations';
                break;
            case 'isEquipmentOn':
                chapterName = 'equipment';
                break;
        }
        if (checkbox.checked) {
            this.extraChapters[checkbox.id] = true;
            this.editFieldsWrapper.querySelector(`.${chapterName}`).classList.add('active');
            if (chapterName === 'choice-trans') {
                this.editFieldsWrapper.querySelector(`.scheme`).classList.add('active');
                this.editFieldsWrapper.querySelector(`.placing`).classList.add('active');
            } else if (chapterName === 'choice-prof') {
                this.editFieldsWrapper.querySelector('.acoustic').classList.add('active');
                this.editFieldsWrapper.querySelector('.reverb').classList.add('active');
                this.editFieldsWrapper.querySelector('.direct-spl').classList.add('active');
                this.editFieldsWrapper.querySelector('.total-spl').classList.add('active');
                this.editFieldsWrapper.querySelector('.sti').classList.add('active');
                this.editFieldsWrapper.querySelector('.alcons').classList.add('active');
                this.editFieldsWrapper.querySelector('.conclusions').classList.add('active');
            }
        } else {
            this.extraChapters[checkbox.id] = false;
            this.editFieldsWrapper.querySelector(`.${chapterName}`).classList.remove('active');
            if (chapterName === 'choice-trans') {
                this.editFieldsWrapper.querySelector(`.scheme`).classList.remove('active');
                this.editFieldsWrapper.querySelector(`.placing`).classList.remove('active');
            } else if (chapterName === 'choice-prof') {
                this.editFieldsWrapper.querySelector('.acoustic').classList.remove('active');
                this.editFieldsWrapper.querySelector('.reverb').classList.remove('active');
                this.editFieldsWrapper.querySelector('.direct-spl').classList.remove('active');
                this.editFieldsWrapper.querySelector('.total-spl').classList.remove('active');
                this.editFieldsWrapper.querySelector('.sti').classList.remove('active');
                this.editFieldsWrapper.querySelector('.alcons').classList.remove('active');
                this.editFieldsWrapper.querySelector('.conclusions').classList.remove('active');
            }
        }
    }
    addLine = (adderBtn) => {
        let chapterName = adderBtn.id.split('-')[0];
        if (chapterName === 'special') {
            this.specialNumber++;
            let specialLines = this.editFieldsWrapper.querySelector('.special-lines');
            let div = document.createElement('div');
            div.className = "special-line";
            div.innerHTML = `<p class="special-number">${this.specialNumber}.</p>
                            <textarea name="special-textarea" cols="10" rows="2" class="special-textarea"></textarea>`;
            specialLines.appendChild(div);
        } else if (chapterName === 'recommendations') {
            this.recommendationsNumber++;
            let recommendationsLines = this.editFieldsWrapper.querySelector('.recommendations-lines');
            let div = document.createElement('div');
            div.className = "recommendations-line";
            div.innerHTML = `<p class="recommendations-number">${this.recommendationsNumber}.</p>
                            <input class="recommendations-input" type="text"/>
                            <input class="recommendations-input" type="text"/>
                            <textarea name="recommendations-textarea" cols="10" rows="2" class="recommendations-textarea"></textarea>`;
            recommendationsLines.appendChild(div);
        }
    }
    showFileName = (imgNewBtn) => {
        let chapterName = imgNewBtn.id.split('-')[0];
        if (chapterName === 'scheme') {
            let fileName = this.editFieldsWrapper.querySelector('.scheme-img-name-new');
            fileName.textContent = imgNewBtn.files[0].name;
        } else if (chapterName === 'placing') {
            let fileName = this.editFieldsWrapper.querySelector('.placing-img-name-new');
            fileName.textContent = imgNewBtn.files[0].name;
        }
    }
    /* - UX */
    /* + работа с информацией */
    collectInfo = async () => {
        const titleChapter = this.getTitileChapterInfo();
        const peculiarityChapter = this.getPeculiarityChapterInfo();
        const choiceChapter = await this.getChoiceChapterInfo();
        const specificationChapter = await this.getSpecificationChapterInfo();
        return {
            template: this.template,
            kpId: this.kpId,
            extraChapters: this.extraChapters,
            titleChapter,
            peculiarityChapter,
            choiceChapter,
            specificationChapter,
        };
    }
    getTitileChapterInfo = () => {
        let currency = 0;
        Array.from(this.currencyWrapper.children).forEach((item, idx) => {
            if (item.children[0].checked) {
                currency = idx;
            }
        });
        return {
            fio: this.fio.value,
            jobTitle: this.jobTitle.value,
            organization: this.organization.value,
            address: this.address.value,
            object: this.object.value,
            kpId: this.titleInfo.id,
            date: moment().format('DD.MM.YYYY'),
            fio_manager: `${this.titleInfo.manager.name} ${this.titleInfo.manager.surname}`,
            occupy_manager: this.titleInfo.manager.occupy,
            tel_manager: this.titleInfo.phone,
            email_manager: this.titleInfo.email,
            currency,
        };
    }
    getPeculiarityChapterInfo = () => {
        let specialsResult = [];
        let specialsFields = Array.from(this.peculiarityChapter.querySelectorAll('.special-textarea'));
        specialsFields.forEach((special, idx) => {
            if (special.value !== '') {
                specialsResult.push({special_text: special.value, special_position: idx + 1});
            }
        });
        return specialsResult;
    }
    getChoiceChapterInfo = async () => {
        const formData = new FormData();
        let isSomthingNew = false;
        let newSchemeImgName = '';
        let newPlacingImgName = '';
        formData.append('id', this.kpId);
        if (document.querySelector('.scheme-img-name-new').value && document.querySelector('#scheme-img').files[0]) {
            newSchemeImgName = document.querySelector('.scheme-img-name-new').value;
            formData.append('newSchemeImgName', newSchemeImgName);
            formData.append('schemeImg', document.querySelector('#scheme-img').files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.placing-img-name-new').value && document.querySelector("#placing-img").files[0]) {
            newPlacingImgName = document.querySelector('.placing-img-name-new').value;
            formData.append('newPlacingImgName', newPlacingImgName);
            formData.append('placingImg', document.querySelector("#placing-img").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.acoustic-img-name-new-1').value && document.querySelector("#acoustic-img-1").files[0]) {
            formData.append('newAcousticImgName1', document.querySelector('.acoustic-img-name-new-1').value);
            formData.append('acousticImg1', document.querySelector("#acoustic-img-1").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.acoustic-img-name-new-2').value && document.querySelector("#acoustic-img-2").files[0]) {
            formData.append('newAcousticImgName2', document.querySelector('.acoustic-img-name-new-2').value);
            formData.append('acousticImg2', document.querySelector("#acoustic-img-2").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.reverb-img-name-new').value && document.querySelector("#reverb-img").files[0]) {
            formData.append('newRverbImgName', document.querySelector('.reverb-img-name-new').value);
            formData.append('reverbImg', document.querySelector("#reverb-img").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.direct-spl-img-name-new-1').value && document.querySelector("#direct-spl-img-1").files[0]) {
            formData.append('newDirectSplImgName1', document.querySelector('.direct-spl-img-name-new-1').value);
            formData.append('directSplImg1', document.querySelector("#direct-spl-img-1").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.direct-spl-img-name-new-2').value && document.querySelector("#direct-spl-img-2").files[0]) {
            formData.append('newDirectSplImgName2', document.querySelector('.direct-spl-img-name-new-2').value);
            formData.append('directSplImg2', document.querySelector("#direct-spl-img-2").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.total-spl-img-name-new').value && document.querySelector("#total-spl-img").files[0]) {
            formData.append('newTotalSplImgName', document.querySelector('.total-spl-img-name-new').value);
            formData.append('totalSplImg', document.querySelector("#total-spl-img").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.sti-img-name-new-1').value && document.querySelector("#sti-img-1").files[0]) {
            formData.append('newStiImgName1', document.querySelector('.sti-img-name-new-1').value);
            formData.append('stiImg1', document.querySelector("#sti-img-1").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.sti-img-name-new-2').value && document.querySelector("#sti-img-2").files[0]) {
            formData.append('newStiImgName2', document.querySelector('.sti-img-name-new-2').value);
            formData.append('stiImg2', document.querySelector("#sti-img-2").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.alcons-img-name-new-1').value && document.querySelector("#alcons-img-1").files[0]) {
            formData.append('newAlconsImgName1', document.querySelector('.alcons-img-name-new-1').value);
            formData.append('alconsImg1', document.querySelector("#alcons-img-1").files[0]);
            isSomthingNew = true;
        }
        if (document.querySelector('.alcons-img-name-new-2').value && document.querySelector("#alcons-img-2").files[0]) {
            formData.append('newAlconsImgName2', document.querySelector('.alcons-img-name-new-2').value);
            formData.append('alconsImg2', document.querySelector("#alcons-img-2").files[0]);
            isSomthingNew = true;
        }
        if (isSomthingNew) {
            let response = await fetch('/kpischet/downloadImg', {
                method: 'POST',
                body: formData
            });
            response = await response.json();
            let newSchemeImgId = this.schemeSelect.value.split('~')[0];
            let newSchemeImgName = this.schemeSelect.value.split('~')[1];
            if (response.newSchemeImgId !== -1) {
                newSchemeImgId = response.newSchemeImgId;
                newSchemeImgName = response.newSchemeImgName;
            }
            let newPlacingImgId = this.placingSelect.value.split('~')[0];
            let newPlacingImgName = this.placingSelect.value.split('~')[1];
            if (response.newPlacingImgId !== -1) {
                newPlacingImgId = response.newPlacingImgId;
                newPlacingImgName = response.newPlacingImgName;
            }
            await this.getInfoFromServer();
            this.clearSelects();
            this.pasteChioseChapterInfo();
            return {
                baseText: this.choiceSelect.value,
                modifiedText: document.querySelector('.trans-choice-textarea').value,
                modifiedTextAcoustic: this.choiceTextAcoustic.value,
                schemeImg: newSchemeImgId,
                placingImg: newPlacingImgId,
                schemeImgName: newSchemeImgName,
                placingImgName: newPlacingImgName,

                acousticImgName1: this.acousticImgName1.value,
                acousticImgName2: this.acousticImgName2.value,
                acousticImg1: this.acousticImg1.textContent,
                acousticImg2: this.acousticImg2.textContent,

                reverbImgName: this.reverbImgName.value,
                reverbImg: this.reverbImg.textContent,

                directSplImgName1: this.directSplImgName1.value,
                directSplImgName2: this.directSplImgName2.value,
                directSplImg1: this.directSplImg1.textContent,
                directSplImg2: this.directSplImg2.textContent,

                totalSplImgName: this.totalSplImgName.value,
                totalSplImg: this.totalSplImg.textContent,

                stiImgName1: this.stiImgName1.value,
                stiImgName2: this.stiImgName2.value,
                stiImg1: this.stiImg1.textContent,
                stiImg2: this.stiImg2.textContent,

                alconsImgName1: this.alconsImgName1.value,
                alconsImgName2: this.alconsImgName2.value,
                alconsImg1: this.alconsImg1.textContent,
                alconsImg2: this.alconsImg2.textContent,

                acousticTextarea: this.acousticTextarea.value,
                reverbTextarea: this.reverbTextarea.value,
                directSplTextarea: this.directSplTextarea.value,
                totalSplTextarea: this.totalSplTextarea.value,
                stiTextarea: this.stiTextarea.value,
                alconsTextarea: this.alconsTextarea.value,
                conclusionsTextarea1: this.conclusionsTextarea1.value,
                conclusionsTextarea2: this.conclusionsTextarea2.value,
            };
        } else {
            return {
                baseText: this.choiceSelect.value,
                modifiedText: document.querySelector('.trans-choice-textarea').value,
                modifiedTextAcoustic: this.choiceTextAcoustic.value,
                schemeImg: this.schemeSelect.value.split('~')[0],
                placingImg: this.placingSelect.value.split('~')[0],
                schemeImgName: this.schemeSelect.value.split('~')[1],
                placingImgName: this.placingSelect.value.split('~')[1],

                acousticImgName1: this.acousticImgName1.value,
                acousticImgName2: this.acousticImgName2.value,
                acousticImg1: this.acousticImg1.textContent,
                acousticImg2: this.acousticImg2.textContent,

                reverbImgName: this.reverbImgName.value,
                reverbImg: this.reverbImg.textContent,

                directSplImgName1: this.directSplImgName1.value,
                directSplImgName2: this.directSplImgName2.value,
                directSplImg1: this.directSplImg1.textContent,
                directSplImg2: this.directSplImg2.textContent,

                totalSplImgName: this.totalSplImgName.value,
                totalSplImg: this.totalSplImg.textContent,

                stiImgName1: this.stiImgName1.value,
                stiImgName2: this.stiImgName2.value,
                stiImg1: this.stiImg1.textContent,
                stiImg2: this.stiImg2.textContent,

                alconsImgName1: this.alconsImgName1.value,
                alconsImgName2: this.alconsImgName2.value,
                alconsImg1: this.alconsImg1.textContent,
                alconsImg2: this.alconsImg2.textContent,

                acousticTextarea: this.acousticTextarea.value,
                reverbTextarea: this.reverbTextarea.value,
                directSplTextarea: this.directSplTextarea.value,
                totalSplTextarea: this.totalSplTextarea.value,
                stiTextarea: this.stiTextarea.value,
                alconsTextarea: this.alconsTextarea.value,
                conclusionsTextarea1: this.conclusionsTextarea1.value,
                conclusionsTextarea2: this.conclusionsTextarea2.value,
            };
        }
    }
    clearSelects = () => {
        this.schemeSelect.innerHTML = '';
        this.placingSelect.innerHTML = '';
        document.querySelector('.scheme-img-name-new').value = '';
        document.querySelector('.placing-img-name-new').value = '';
        document.querySelector('#scheme-img').value = '';
        document.querySelector("#placing-img").value = '';
    }
    getSpecificationChapterInfo = async () => {
        this.modelsExtra = await this.addModelsExtraInfo();
        for (let i = 0; i < this.modelsExtra.length; i++) {
            this.models.forEach(model => {
                if (model.model_id === this.modelsExtra[i].id) {
                    this.modelsExtra[i].model_count = model.model_count;
                    this.modelsExtra[i].presence = model.presence;
                    this.modelsExtra[i].price = model.price;
                    this.modelsExtra[i].sort = model.sort;
                    this.modelsExtra[i].priceOne = model.priceOne;
                    this.modelsExtra[i].priceAll = model.priceAll;
                }
            });
        }
        this.modelsExtra.sort(this.modelsSort)

        let recomendations = [];
        Array.from(document.querySelector('.recommendations-lines').children).forEach(line => {
            if (line.children[1].value !== '') {
                recomendations.push({
                    recommendationPosition: line.children[0].textContent,
                    recommendationModel: line.children[1].value,
                    recommendationCount: line.children[2].value,
                    recommendationText: line.children[3].value,
                });
            }
        });
        
        return {
            sum: this.sum,
            models: this.models,
            modelsExtra: this.modelsExtra,
            unitModel: this.unitModel,
            unitCabinet: this.unitCabinet,
            ratedPowerSpeaker: this.ratedPowerSpeaker,
            mass: this.mass,
            size: this.size,
            powerConsumption: this.powerConsumption,
            maxPower: this.maxPower,
            recomendations
        };
    }
    modelsSort (a, b) {
        if (a.sort > b.sort) return 1;
        if (a.sort == b.sort) return 0;
        if (a.sort < b.sort) return -1;
    }
    addModelsExtraInfo = async () => {
        const modelIdxs = [];
        this.models.forEach(model => {
            modelIdxs.push(model.id);
        });
        const response = await fetch('http://zend2.arstel.su/kpischet/findModelExtraInfo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json;charset=utf-8'
            },
            body: JSON.stringify({idxs: modelIdxs})
        });
        return await response.json();
    }
    shareInfoToSave = async () => {
        let info = await this.collectInfo();
        await this.saveUpdateInfo(info);
    }
    /* - работа с информацией */
}

const kpId = window.location.href.split('=')[1];
const serverInfo = new ServerInfo(kpId);
