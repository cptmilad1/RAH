import i18n from '../settings/locals/i18n.js'
import BrandLogo from '../../global/BrandLogo.jsx'
import LinkBtn from "./linkBtn";

function HeaderBackward(){
    return (
        <header className="mb-5 flex items-center justify-between sm:mb-7">
          <LinkBtn link="dashboard" title={i18n.t("بازگشت به داشبورد")}/>
          <span className="flex items-center gap-2 text-sm font-black text-[#234a39]">
            <BrandLogo className="size-8 rounded-[11px]" />{i18n.t("راه")}</span>
        </header>
    )
}
export default HeaderBackward