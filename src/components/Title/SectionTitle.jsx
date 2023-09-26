import "./Title.css";
const SectionTitle = ({ title, subTitle }) => {
    return (
        <div className="w-full flex flex-col justify-center items-center">
            {/* <h2>{title}</h2> */}
            <div className="w-full lg:w-8/12">
                <div className="divider"><span className="text-lg lg:text-5xl font-semibold capitalize">{title}</span></div>
            </div>
            <h2>{subTitle}</h2>
        </div>
    );
};

export default SectionTitle;
