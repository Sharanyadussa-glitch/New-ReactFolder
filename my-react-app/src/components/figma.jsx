import Pictures from "../../pictures/pic3.png";
function Figma(props){
//let Name = "FigmaProject";

return(
        <div className="project">
        <img src={Pictures} alt="Pictures" className="figmapic"/>
        <h2>{Name}</h2>
        <h4>https://github.com/Sharanyadussa-glitch/Assignement-7</h4>
        <h4>Techusedisvscode, Figma,html</h4>
        <p className="description">Figma to HTML and CSS. For another class assignment, I used a Figma design as a reference to build a web page with HTML and CSS. I wrote the HTML to structure the page and used CSS to match the design. The main challenge was getting details like spacing, alignment, and font sizes to look right in the browser. I learned how to turn a design into a working web page and use Figma to check the details as I built it.</p>

        
        </div>
    )


}


export default Figma;