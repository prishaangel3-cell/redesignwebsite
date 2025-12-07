import { useState } from 'react';
import svgPaths from "./imports/svg-fcc9cyka0a";
import imgLambangKotaSibolga1 from "figma:asset/d072bd9d190cdb74c122828402701894b4a79f67.png";
import imgImage2 from "figma:asset/fe61685b5d2ff60acb5b8fb99b7c2389732ad630.png";
import imgImage3 from "figma:asset/70ea39997d84bd4537fd2bbf7132834165c0c039.png";
import imgImage4 from "figma:asset/92caa45b987fe48de1e08f386641565cce78f1c7.png";
import imgImage8 from "figma:asset/4c6cdfc7f373483b3f6465e69ac41f5225281088.png";
import imgImage9 from "figma:asset/f6c67be304006789c4399e1f2b5f6175bbc9c6f6.png";
import imgImage1 from "figma:asset/6ef8404ac282a4813bdbdfa8aafd78685758c044.png";

function Frame1() {
  return (
    <div className="content-stretch flex items-center mr-[-10px] p-[10px] relative shrink-0">
      <div className="h-[72px] relative shrink-0 w-[68px]" data-name="Lambang_Kota_Sibolga 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgLambangKotaSibolga1} />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-center mr-[-10px] p-[10px] relative shrink-0">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[#101828] text-[20px] w-[267px]">Pemerintah Kota Sibolga</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center pl-0 pr-[10px] py-0 relative shrink-0">
      <Frame1 />
      <Frame />
    </div>
  );
}

interface Frame3Props {
  onClick?: () => void;
}

function Frame3({ onClick }: Frame3Props) {
  return (
    <div className="content-stretch flex items-center justify-center p-[10px] relative shrink-0 cursor-pointer" onClick={onClick}>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[#101828] text-[20px] text-nowrap whitespace-pre">Beranda</p>
    </div>
  );
}

function Frame4({ onClick }: Frame3Props) {
  return (
    <div className="content-stretch flex items-center justify-center p-[10px] relative shrink-0 cursor-pointer" onClick={onClick}>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[#101828] text-[20px] text-nowrap whitespace-pre">Profil</p>
    </div>
  );
}

function Frame5({ onClick }: Frame3Props) {
  return (
    <div className="content-stretch flex items-center justify-center p-[10px] relative shrink-0 cursor-pointer" onClick={onClick}>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[#101828] text-[20px] text-nowrap whitespace-pre">Pemerintahan</p>
    </div>
  );
}

function Frame6({ onClick }: Frame3Props) {
  return (
    <div className="content-stretch flex items-center justify-center p-[10px] relative shrink-0 cursor-pointer" onClick={onClick}>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[#101828] text-[20px] text-nowrap whitespace-pre">Layanan Publik</p>
    </div>
  );
}

function Frame7({ onClick }: Frame3Props) {
  return (
    <div className="content-stretch flex items-center justify-center p-[10px] relative shrink-0 cursor-pointer" onClick={onClick}>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[30px] not-italic relative shrink-0 text-[#101828] text-[20px] text-nowrap whitespace-pre">Berita</p>
    </div>
  );
}

interface Frame8Props {
  onNavClick: (section: string) => void;
}

function Frame8({ onNavClick }: Frame8Props) {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[845px]">
      <Frame3 onClick={() => onNavClick('hero')} />
      <Frame4 onClick={() => onNavClick('profile')} />
      <Frame5 onClick={() => onNavClick('services')} />
      <Frame6 onClick={() => onNavClick('services')} />
      <Frame7 onClick={() => onNavClick('news')} />
    </div>
  );
}

function Frame9({ onNavClick }: Frame8Props) {
  return (
    <div className="absolute bg-[#b3d7fb] content-stretch flex gap-[71px] items-center left-[calc(50%+0.5px)] pl-[101px] pr-[93px] py-0 top-0 translate-x-[-50%]">
      <Frame2 />
      <Frame8 onNavClick={onNavClick} />
    </div>
  );
}

interface Frame10Props {
  onClick?: () => void;
}

function Frame10({ onClick }: Frame10Props) {
  return (
    <div className="absolute bg-[#3f88d3] content-stretch flex items-center justify-center left-1/2 px-[20px] py-[10px] rounded-[12px] top-[673.33px] translate-x-[-50%] cursor-pointer" onClick={onClick}>
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[20px] text-center text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
        Lihat Profil Kota
      </p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute bg-[#b3d7fb] content-stretch flex items-center justify-center left-[26px] px-[17px] py-[300px] top-[924px] w-[555px]">
      <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[90px] relative shrink-0 text-[#264968] text-[72px] w-[521px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        ADA APA DISIBOLGA?
      </p>
    </div>
  );
}

function BxRightArrow() {
  return (
    <div className="relative size-[78px]" data-name="bx:right-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78 78">
        <g id="bx:right-arrow">
          <path d={svgPaths.p2dba7500} fill="var(--fill-0, #264968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[294px]">
      <p className="font-['Roboto:Bold',sans-serif] font-bold h-[36px] leading-[44px] relative shrink-0 text-[#264968] text-[36px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        WISATA ALAM
      </p>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[43px] leading-[28px] not-italic relative shrink-0 text-[#667085] text-[16px] w-full">Sibolga merupakan kota yang indah akan Wisata Alamnya</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start px-[16px] py-[64px] relative rounded-[26px] shrink-0 w-[326px]">
      <div aria-hidden="true" className="absolute border-2 border-[#264968] border-solid inset-0 pointer-events-none rounded-[26px]" />
      <div className="aspect-[278/181] relative rounded-[7px] shrink-0 w-full" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[7px] size-full" src={imgImage2} />
      </div>
      <Frame13 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <p className="font-['Roboto:Bold',sans-serif] font-bold h-[36px] leading-[44px] relative shrink-0 text-[#264968] text-[36px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        KOTA IKAN
      </p>
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold h-[43px] leading-[28px] not-italic relative shrink-0 text-[#667085] text-[16px] w-full">Sibolga merupakan kota yang indah akan Wisata Alamnya</p>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[30px] items-start px-[16px] py-[75px] relative rounded-[26px] shrink-0 w-[294px]">
      <div aria-hidden="true" className="absolute border-2 border-[#101828] border-solid inset-0 pointer-events-none rounded-[26px]" />
      <div className="aspect-[275/183] relative rounded-[7px] shrink-0 w-full" data-name="image 3">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[7px] size-full" src={imgImage3} />
      </div>
      <Frame14 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[106px] items-center relative shrink-0">
      <Frame15 />
      <Frame16 />
    </div>
  );
}

function BxRightArrow1() {
  return (
    <div className="relative shrink-0 size-[78px]" data-name="bx:right-arrow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78 78">
        <g id="bx:right-arrow">
          <path d={svgPaths.p2dba7500} fill="var(--fill-0, #264968)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

interface Frame18Props {
  onPrev: () => void;
  onNext: () => void;
}

function Frame18({ onPrev, onNext }: Frame18Props) {
  return (
    <div className="absolute content-stretch flex items-center left-[620px] top-[1112px]">
      <div className="flex items-center justify-center relative shrink-0 cursor-pointer" onClick={onPrev}>
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <BxRightArrow />
        </div>
      </div>
      <Frame17 />
      <div className="cursor-pointer" onClick={onNext}>
        <BxRightArrow1 />
      </div>
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-1/2 text-center top-[1778px] translate-x-[-50%] w-[716px]">
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[24px] relative shrink-0 text-[#8ec3f8] text-[16px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        Layanan Publik
      </p>
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[38px] relative shrink-0 text-[30px] text-white w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        PELAYANAN PEMERINTAHAN KOTA AMBON
      </p>
    </div>
  );
}

function FluentPeopleToolbox20Regular() {
  return (
    <div className="mb-[-21px] relative shrink-0 size-[87px]" data-name="fluent:people-toolbox-20-regular">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 87 87">
        <g id="fluent:people-toolbox-20-regular">
          <path d={svgPaths.p1181be80} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="h-[95px] mb-[-21px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] h-[95px] items-center px-[29px] py-[26px] relative w-full">
          <div className="absolute h-[95px] left-0 top-0 w-[302px]" data-name="Subtract">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 302 95">
              <path d={svgPaths.p20ec6f00} fill="var(--fill-0, #B3D7FB)" id="Subtract" />
            </svg>
          </div>
          <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            KETENAGAKERJAAN
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pt-0 px-0 relative shrink-0 w-[302px]">
      <FluentPeopleToolbox20Regular />
      <Frame20 />
    </div>
  );
}

function CarbonSubnetAclRules() {
  return (
    <div className="mb-[-21px] relative shrink-0 size-[87px]" data-name="carbon:subnet-acl-rules">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 87 87">
        <g id="carbon:subnet-acl-rules">
          <path d={svgPaths.p2c70d800} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p22431000} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame26() {
  return (
    <div className="h-[95px] mb-[-21px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] h-[95px] items-center px-[80px] py-[32px] relative w-full">
          <div className="absolute h-[95px] left-0 top-0 w-[302px]" data-name="Subtract">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 302 95">
              <path d={svgPaths.p20ec6f00} fill="var(--fill-0, #B3D7FB)" id="Subtract" />
            </svg>
          </div>
          <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            PERIZINAN
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pt-0 px-0 relative shrink-0 w-[302px]">
      <CarbonSubnetAclRules />
      <Frame26 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex gap-[187px] items-center relative shrink-0">
      <Frame21 />
      <Frame27 />
    </div>
  );
}

function EmojioneMonotoneSchool() {
  return (
    <div className="mb-[-21px] relative shrink-0 size-[87px]" data-name="emojione-monotone:school">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 87 87">
        <g id="emojione-monotone:school">
          <path d={svgPaths.p39d10a80} fill="var(--fill-0, #B3D7FB)" id="Vector" />
          <path d={svgPaths.p22909780} fill="var(--fill-0, #101828)" id="Vector_2" />
          <path d={svgPaths.p3506ff00} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p5c33180} fill="var(--fill-0, #101828)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div className="h-[95px] mb-[-21px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] h-[95px] items-center pl-[72px] pr-[29px] py-[26px] relative w-full">
          <div className="absolute h-[95px] left-0 top-0 w-[302px]" data-name="Subtract">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 302 95">
              <path d={svgPaths.p20ec6f00} fill="var(--fill-0, #B3D7FB)" id="Subtract" />
            </svg>
          </div>
          <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            PENDIDIKAN
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pt-0 px-0 relative shrink-0 w-[302px]">
      <EmojioneMonotoneSchool />
      <Frame22 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex gap-[187px] items-center relative shrink-0 w-full">
      <Frame39 />
      <Frame28 />
    </div>
  );
}

function IxHealthFilled() {
  return (
    <div className="mb-[-21px] relative shrink-0 size-[87px]" data-name="ix:health-filled">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 87 87">
        <g id="ix:health-filled">
          <path clipRule="evenodd" d={svgPaths.p30a97600} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="h-[95px] mb-[-21px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] h-[95px] items-center pl-[79px] pr-[29px] py-[26px] relative w-full">
          <div className="absolute h-[95px] left-0 top-0 w-[302px]" data-name="Subtract">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 302 95">
              <path d={svgPaths.p20ec6f00} fill="var(--fill-0, #B3D7FB)" id="Subtract" />
            </svg>
          </div>
          <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            KESEHATAN
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pt-0 px-0 relative shrink-0 w-[302px]">
      <IxHealthFilled />
      <Frame23 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[20%_10%_12.25%_7.5%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 72 59">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p7a04680} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.pdb9da80} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p34b40a00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p15d23000} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function PepiconsPencilPeople() {
  return (
    <div className="mb-[-21px] overflow-clip relative shrink-0 size-[87px]" data-name="pepicons-pencil:people">
      <Group />
    </div>
  );
}

function Frame24() {
  return (
    <div className="h-[95px] mb-[-21px] relative shrink-0 w-full">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] h-[95px] items-center pl-[61px] pr-[29px] py-[26px] relative w-full">
          <div className="absolute h-[95px] left-0 top-0 w-[302px]" data-name="Subtract">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 302 95">
              <path d={svgPaths.p20ec6f00} fill="var(--fill-0, #B3D7FB)" id="Subtract" />
            </svg>
          </div>
          <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[32px] relative shrink-0 text-[#101828] text-[24px] text-center text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
            KEPENDUDUKAN
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pt-0 px-0 relative shrink-0 w-[302px]">
      <PepiconsPencilPeople />
      <Frame24 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[243px] items-center relative shrink-0">
      <Frame29 />
      <Frame32 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[88px] items-center left-1/2 top-[2025px] translate-x-[-50%] w-[1280px]">
      <Frame40 />
      <Frame38 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-full">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[12px] text-black w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        29 NOVEMBER 2025
      </p>
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[24px] text-black w-[407px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Tapanuli Tengah dan Sibolga Masih Terisolasi, Tim Gabungan Fokus Buka Jalur `}</p>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#98a2b3] text-[12px] w-[411px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Dua wilayah di Sumut jadi perhatian serius pascabencana banjir dan longsor.
        <br aria-hidden="true" />
        Dua wilayah yang masih terisolasi adalah Tapanuli Tengah dan Kota Sibolga.
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal h-[14px] leading-[18px] relative shrink-0 text-[#f04438] text-[12px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>{`Baca selengkapnya >>`}</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[22px] h-[428px] items-start left-[43px] px-[4px] py-[8px] rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2858px] w-[421px]">
      <div className="aspect-[408/229] relative shrink-0 w-full" data-name="image 4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[133.62%] left-[-0.45%] max-w-none top-[-17.7%] w-full" src={imgImage4} />
        </div>
      </div>
      <Frame42 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-full">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[12px] text-black w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        29 NOVEMBER 2025
      </p>
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[24px] text-black w-[407px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Tapanuli Tengah dan Sibolga Masih Terisolasi, Tim Gabungan Fokus Buka Jalur `}</p>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#98a2b3] text-[12px] w-[411px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Dua wilayah di Sumut jadi perhatian serius pascabencana banjir dan longsor.
        <br aria-hidden="true" />
        Dua wilayah yang masih terisolasi adalah Tapanuli Tengah dan Kota Sibolga.
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal h-[14px] leading-[18px] relative shrink-0 text-[#f04438] text-[12px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>{`Baca selengkapnya >>`}</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[22px] h-[452px] items-start px-[4px] py-[8px] relative rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[421px]">
      <div className="aspect-[408/229] relative rounded-[10px] shrink-0 w-full" data-name="image 4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
          <img alt="" className="absolute h-[133.62%] left-[-0.45%] max-w-none top-[-17.7%] w-full" src={imgImage4} />
        </div>
      </div>
      <Frame50 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-full">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[12px] text-black w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        29 NOVEMBER 2025
      </p>
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[24px] text-black w-[407px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Tapanuli Tengah dan Sibolga Masih Terisolasi, Tim Gabungan Fokus Buka Jalur `}</p>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#98a2b3] text-[12px] w-[411px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Dua wilayah di Sumut jadi perhatian serius pascabencana banjir dan longsor.
        <br aria-hidden="true" />
        Dua wilayah yang masih terisolasi adalah Tapanuli Tengah dan Kota Sibolga.
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal h-[14px] leading-[18px] relative shrink-0 text-[#f04438] text-[12px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>{`Baca selengkapnya >>`}</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[22px] h-[444px] items-center px-[4px] py-[8px] relative rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[420px]">
      <div className="aspect-[408/229] relative rounded-[10px] shrink-0 w-full" data-name="image 8">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[10px]">
          <img alt="" className="absolute h-[103.93%] left-[-0.04%] max-w-none top-[-0.8%] w-[100.09%]" src={imgImage8} />
        </div>
      </div>
      <Frame43 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-full">
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[12px] text-black w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        29 NOVEMBER 2025
      </p>
      <p className="font-['Roboto:SemiBold',sans-serif] font-semibold leading-[32px] relative shrink-0 text-[24px] text-black w-[407px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Tapanuli Tengah dan Sibolga Masih Terisolasi, Tim Gabungan Fokus Buka Jalur `}</p>
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#98a2b3] text-[12px] w-[411px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Dua wilayah di Sumut jadi perhatian serius pascabencana banjir dan longsor.
        <br aria-hidden="true" />
        Dua wilayah yang masih terisolasi adalah Tapanuli Tengah dan Kota Sibolga.
      </p>
      <p className="font-['Roboto:Regular',sans-serif] font-normal h-[14px] leading-[18px] relative shrink-0 text-[#f04438] text-[12px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>{`Baca selengkapnya >>`}</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[22px] h-[442px] items-center px-[4px] py-[8px] relative rounded-[10px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[411px]">
      <div className="aspect-[640/360] relative rounded-[10px] shrink-0 w-full" data-name="image 9">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgImage9} />
      </div>
      <Frame44 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="absolute content-stretch flex gap-[46px] items-end left-[43px] top-[2858px]">
      <Frame48 />
      <Frame46 />
      <Frame45 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="absolute content-stretch flex flex-col gap-px items-center left-[calc(50%+0.5px)] text-center top-[2694px] translate-x-[-50%] w-[545px]">
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[#8ec3f8] text-[16px] w-full">INFORMASI</p>
      <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[38px] relative shrink-0 text-[#264968] text-[30px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        BERITA TERKINI
      </p>
    </div>
  );
}

function FontistoEmail() {
  return (
    <div className="relative shrink-0 size-[49px]" data-name="fontisto:email">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49 49">
        <g id="fontisto:email">
          <path d={svgPaths.p20656600} fill="var(--fill-0, #B3D7FB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[217px]">
      <FontistoEmail />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[28px] min-w-full relative shrink-0 text-[#b3d7fb] text-[18px] text-justify w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Tuhankuu@gmail.com
      </p>
    </div>
  );
}

function MynauiTelephoneCall() {
  return (
    <div className="relative shrink-0 size-[55px]" data-name="mynaui:telephone-call">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55 55">
        <g id="mynaui:telephone-call">
          <path d={svgPaths.p36497200} id="Vector" stroke="var(--stroke-0, #B3D7FB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-[120px]">
      <MynauiTelephoneCall />
      <a className="block font-['Roboto:Medium',sans-serif] font-medium leading-[0] min-w-full relative shrink-0 text-[#b3d7fb] text-[18px] w-[min-content]" href="https://www.semuabis.com/kantor-walikota-ambon-0911-353546" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="cursor-pointer leading-[28px]">(0631) 22000</p>
      </a>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[8.33%_18.75%]" data-name="Group">
      <div className="absolute inset-[-2.18%_-2.91%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 36">
          <g id="Group">
            <path d={svgPaths.p3da377c0} id="Vector" stroke="var(--stroke-0, #B3D7FB)" strokeWidth="1.5" />
            <path d={svgPaths.p10d77600} id="Vector_2" stroke="var(--stroke-0, #B3D7FB)" strokeWidth="1.5" />
            <path d={svgPaths.p7e21100} id="Vector_3" stroke="var(--stroke-0, #B3D7FB)" strokeLinecap="round" strokeWidth="1.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function HugeiconsLocation() {
  return (
    <div className="overflow-clip relative shrink-0 size-[41.25px]" data-name="hugeicons:location-10">
      <Group1 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex flex-col gap-[7px] items-center relative shrink-0 w-[340px]">
      <HugeiconsLocation />
      <p className="font-['Roboto:Medium',sans-serif] font-medium leading-[28px] min-w-full relative shrink-0 text-[#b3d7fb] text-[18px] text-justify w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Jl. Dr. Sutomo No. 26 A, Kota Sibolga, Sumatera Utara
      </p>
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute content-stretch flex gap-[225px] items-start left-[calc(50%+0.5px)] top-[3706px] translate-x-[-50%]">
      <Frame33 />
      <Frame34 />
      <Frame35 />
    </div>
  );
}

function StreamlineFlexColorFacebook1Flat() {
  return (
    <div className="relative shrink-0 size-[93px]" data-name="streamline-flex-color:facebook-1-flat">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 93 93">
        <g id="streamline-flex-color:facebook-1-flat">
          <path d={svgPaths.p3d3ad200} fill="var(--fill-0, #8EC3F8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SkillIconsTwitter() {
  return (
    <div className="overflow-clip relative shrink-0 size-[82px]" data-name="skill-icons:twitter">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82 82">
        <g id="Group">
          <path d={svgPaths.p2c22ab00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p2c22ab00} fill="var(--fill-0, #8EC3F8)" id="Vector_2" />
          <path d={svgPaths.p34b7b180} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[4.17%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 85 85">
        <g id="Group">
          <path clipRule="evenodd" d={svgPaths.p1fc45d00} fill="var(--fill-0, #264968)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p1be96580} fill="var(--fill-0, #264968)" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p22cb2500} fill="var(--fill-0, #8EC3F8)" fillRule="evenodd" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function GgInstagram() {
  return (
    <div className="overflow-clip relative shrink-0 size-[92px]" data-name="gg:instagram">
      <Group2 />
    </div>
  );
}

function UilYoutube() {
  return (
    <div className="relative shrink-0 size-[91px]" data-name="uil:youtube">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 91 91">
        <g id="uil:youtube">
          <path d={svgPaths.p9da4f80} fill="var(--fill-0, #8EC3F8)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute content-stretch flex gap-[19px] items-end left-[calc(50%-9.5px)] top-[3898px] translate-x-[-50%]">
      <StreamlineFlexColorFacebook1Flat />
      <SkillIconsTwitter />
      <GgInstagram />
      <UilYoutube />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center mr-[-10px] p-[10px] relative shrink-0">
      <div className="h-[72px] relative shrink-0 w-[68px]" data-name="Lambang_Kota_Sibolga 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgLambangKotaSibolga1} />
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex items-center justify-center mr-[-10px] p-[10px] relative shrink-0">
      <p className="font-['Roboto:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[#8ec3f8] text-[24px] w-[277px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Pemerintah Kota Sibolga
      </p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute content-stretch flex items-center left-[calc(50%+0.5px)] pl-0 pr-[10px] py-0 top-[3532px] translate-x-[-50%]">
      <Frame12 />
      <Frame19 />
    </div>
  );
}

export default function App() {
  const [carouselIndex] = useState(0);

  const handleNavClick = (section: string) => {
    const scrollPositions: Record<string, number> = {
      hero: 0,
      profile: 924,
      services: 1778,
      news: 2694,
    };
    
    window.scrollTo({
      top: scrollPositions[section] || 0,
      behavior: 'smooth',
    });
  };

  const handleProfileClick = () => {
    window.scrollTo({
      top: 924,
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-white relative size-full" data-name="Angel Panjaitan">
      <div className="absolute h-[832px] left-0 top-[92px] w-[1440px]" data-name="image 1">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgImage1} />
          <div className="absolute bg-[rgba(17,11,60,0.6)] inset-0" />
        </div>
      </div>
      <p className="absolute font-['Roboto_Slab:Regular',sans-serif] font-normal leading-[normal] left-[calc(50%-453px)] text-[128px] text-nowrap top-[378px] whitespace-pre" style={{ 
        WebkitTextStroke: '3px white',
        WebkitTextFillColor: 'transparent',
        color: 'transparent'
      }}>KOTA SIBOLGA</p>
      <Frame9 onNavClick={handleNavClick} />
      <Frame10 onClick={handleProfileClick} />
      <Frame11 />
      <Frame18 onPrev={() => {}} onNext={() => {}} />
      <div className="absolute bg-[#2c5e8f] h-[832px] left-0 top-[1764px] w-[1442px]" />
      <Frame31 />
      <Frame41 />
      {[...Array(2).keys()].map((_, i) => (
        <Frame47 key={i} />
      ))}
      <Frame49 />
      <Frame30 />
      <div className="absolute bg-[#2c5e8f] h-[508px] left-0 top-[3504px] w-[1440px]" />
      <Frame37 />
      <Frame36 />
      <Frame25 />
      <p className="absolute font-['Montserrat:ExtraBold',sans-serif] font-extrabold leading-[30px] left-[calc(16.67%+480px)] text-[#8ec3f8] text-[18px] text-center top-[539px] tracking-[10px] translate-x-[-50%] w-[804px]">SIBOLGA KOTA IKAN</p>
    </div>
  );
}