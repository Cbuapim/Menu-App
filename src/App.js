import "./App.css"
import MenuApp from "./components/MenuApp"

function App() {
  let menuData = [
    {
      menuName: "Bordeaux, France",
      menuItems: [
        { itemId: 1, itemPrice: "85", itemName: "Château Margaux 2018", itemDescription: "Elegant and complex with notes of blackcurrant, cedar, and violet. Full-bodied with silky tannins and a long, refined finish." },
        { itemId: 2, itemPrice: "65", itemName: "Pichon Baron 2019", itemDescription: "Rich and powerful Cabernet Sauvignon blend with dark fruit, tobacco, and graphite. Structured with great aging potential." },
        { itemId: 3, itemPrice: "45", itemName: "Lynch-Bages 2020", itemDescription: "Classic Pauillac style with blackberry, mint, and oak spice. Medium-full body with firm tannins and excellent balance." },
      ],
    },
    {
      menuName: "Tuscany, Italy",
      menuItems: [
        { itemId: 4, itemPrice: "95", itemName: "Sassicaia 2017", itemDescription: "The legendary Super Tuscan. Cabernet-dominant blend with cassis, eucalyptus, and leather. Powerful yet elegant with decades of aging ahead." },
        { itemId: 5, itemPrice: "70", itemName: "Brunello di Montalcino 2016", itemDescription: "100% Sangiovese from the prestigious Montalcino hills. Cherry, rose, and earthy notes with firm acidity and incredible longevity." },
        { itemId: 6, itemPrice: "55", itemName: "Tignanello 2019", itemDescription: "Iconic Antinori blend of Sangiovese and Cabernet. Dark cherry, plum, and vanilla with a smooth, velvety texture." },
      ],
    },
    {
      menuName: "Rioja, Spain",
      menuItems: [
        { itemId: 7, itemPrice: "60", itemName: "Vega Sicilia Único 2012", itemDescription: "Spain's most celebrated wine. Tempranillo and Cabernet aged for over 10 years. Complex layers of dried fruit, tobacco, and balsamic." },
        { itemId: 8, itemPrice: "40", itemName: "La Rioja Alta Gran Reserva 2015", itemDescription: "Traditional Rioja style with strawberry, vanilla, and coconut from American oak aging. Elegant and silky with a long finish." },
        { itemId: 9, itemPrice: "35", itemName: "Muga Prado Enea 2016", itemDescription: "Rich and complex Gran Reserva with dark cherry, spice, and leather. Full-bodied with well-integrated tannins." },
      ],
    },
    {
      menuName: "Napa Valley, California",
      menuItems: [
        { itemId: 10, itemPrice: "120", itemName: "Opus One 2019", itemDescription: "The iconic Mondavi-Rothschild collaboration. Cabernet-dominant Meritage with blackberry, dark chocolate, and cassis. Opulent and structured." },
        { itemId: 11, itemPrice: "90", itemName: "Caymus Special Selection 2020", itemDescription: "Lush and full-bodied Napa Cabernet with ripe plum, mocha, and vanilla. Smooth tannins and a rich, warming finish." },
        { itemId: 12, itemPrice: "75", itemName: "Silver Oak Alexander Valley 2018", itemDescription: "American oak-aged Cabernet with cherry, dill, and coconut notes. Approachable now with great structure for aging." },
      ],
    },
  ]

  return (
    <div className="App">
      <MenuApp data={menuData} />
    </div>
  )
}

export default App
