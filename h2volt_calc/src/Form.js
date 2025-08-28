import './Form.css'
import { useState } from 'react';

function Form() {
  // let [user_type, Set_user_type] = useState("")
  let [roof_place, Set_roof_place] = useState("")
  let [roof_angle, Set_roof_angle] = useState("")
  let [bmodify, Set_bmodify] = useState("")
  // let [region, Set_region] = useState("")
  let [way_to_tell_cost, Set_way_to_tell_cost] = useState("")

  let regions_list = [
            "Dolnośląskie",
            "Kujawsko-pomorskie",
            "Lubelskie",
            "Lubuskie",
            "Łódzkie",
            "Małopolskie",
            "Mazowieckie",
            "Opolskie",
            "Podkarpackie",
            "Podlaskie",
            "Pomorskie",
            "Śląskie",
            "Świętokrzyskie",
            "Warmińsko-mazurskie",
            "Wielkopolskie",
            "Zachodniopomorskie",]

  let orintations_list =[
    "wschód",
    "zachód",
    "południe",
    "południowy zachód",
    "południowy wschód",
  ]
      
      let cost_type_add_context = "";

      if(way_to_tell_cost === "Liczba mieszkańców budynku")
      {
        cost_type_add_context = (
          <tr>
            <td>Liczba mieszkańców budynku</td>
            <td>
              <input type='number'/>
            </td>
          </tr>
        );
      }
      else if(way_to_tell_cost === "Rachunek za energię elektryczną")
      {
        cost_type_add_context = [
          (<tr>
            <td>Okres jaki pokrywa rachunek za energię</td>
            <td>
              <select id='cost_time'>
                <option value={"Null"}></option>
                <option value={"miesiąc"}>miesiąc</option>
                <option value={"kwartał"}>kwartał</option>
                <option value={"rok"}>rok</option>
              </select>
            </td>
          </tr>),
          (<tr>
            <td>Zużycie energii elektrycznej w danym okresie</td>
            <td>
              <input type='number'/>
            </td>
          </tr>),
          (<tr>
            <td>Kwota brutto z rachunku w wybranym okresie</td>
            <td>
              <input type='number'/>
            </td>
          </tr>)
          ]
      }

    let instalation_places_list = [
      "dach płaski",
      "dach pochyły",
      "dach grunt",
    ]

    let roof_types_list =[
      "blachodachówka",
      "dachówka",
      "blacha na rąbek",
      "blacha trapezowa",
      "gont bitumiczny"
    ]

    let roof_place_add_context = ""

    if(roof_place === "dach pochyły")
    {
      roof_place_add_context = [
        (<tr>
            <td>Kąt nachylenia dachu</td>
            <td>
              <select id='roof_angle' onChange={(e)=>{Set_roof_angle(e.target.value)}}>
                <option value={"Null"}></option>
                <option value={"30"}>30</option>
                <option value={"45"}>45</option>
                <option value={"60"}>60</option>
              </select>
            </td>
          </tr>),
          (<tr>
              <td>Rodzaj pokrycia dachu</td>
                <td>
                  <select id='instalation_place'>
                    <option value={"Null"}></option>
                    {
                    roof_types_list.map((rt, i) => (<option key={i} value={rt}>{rt}</option>))
                    }
                  </select>
              </td>
            </tr>),
      ]
    }

    let panels_list = [
        "Solar1",
        "Ultra volt v3",
      ]
    let inwerter_types_list = [
      "1,0 kW 1-fazowy",
      "2,0 kW 1-fazowy",
      "3,0 kW 1-fazowy",
      "3,0 kW 3-fazowy",
      "5,0 kW 3-fazowy",
      "6,0 kW 3-fazowy",
      "8,0 kW 3-fazowy",
      "10,0 kW 3-fazowy"
    ]

    let modified_context = ""

    if(bmodify === "Tak")
    {
      modified_context = [
        (<tr>
              <td>Ilość paneli</td>
                <td>
                  <input type='number'/>
              </td>
            </tr>),
          (<tr>
              <td>Typ inwertera</td>
                <td>
                  <select id='inwerter_type'>
                    <option value={"Null"}></option>
                    {
                    inwerter_types_list.map((inty, i) => (<option key={i} value={inty}>{inty}</option>))
                    }
                  </select>
              </td>
            </tr>)
      ]
    }

  return (
    <div className="App">
    <table>
      <tr>
        <td>Typ użytkownika:</td>
        <td>
            <select id='_user_type'>
            <option value={"Null"}></option>
            <option value={"Gospodarstwo domowe"}>Gospodarstwo domowe</option>
            <option value={"Firma"}>Firma</option>
            </select>
        </td>
      </tr>
      <tr>
        <td>Województwo:</td>
        <td>
          <select id='region'>
            <option value={"Null"}></option>
            {
            regions_list.map((reg, i) => (<option key={i} value={reg}>{reg}</option>))
            }
          </select>
        </td>
      </tr>
      <tr>
        <td>Typ użytkownika:</td>
        <td>
            <select id='sposob_podania_zuzycia' onChange={(e) => Set_way_to_tell_cost(e.target.value)}>
              <option value={"Null"}></option>
              <option value={"Rachunek za energię elektryczną"}>Rachunek za energię elektryczną</option>
              <option value={"Liczba mieszkańców budynku"}>Liczba mieszkańców budynku</option>
            </select>
        </td>
      </tr>
      {cost_type_add_context}
      <tr>
            <td>Powierzchnia</td>
            <td>
              <select id='orientation'>
                <option value={"Null"}></option>
                {
                orintations_list.map((or, i) => (<option key={i} value={or}>{or}</option>))
                }
              </select>
            </td>
      </tr>
      <tr>
            <td>Miejsce zabudowy</td>
            <td>
              <select id='instalation_place' onChange={(e) => Set_roof_place(e.target.value)}>
                <option value={"Null"}></option>
                {
                instalation_places_list.map((place, i) => (<option key={i} value={place}>{place}</option>))
                }
              </select>
            </td>
      </tr>
      {roof_place_add_context}
      <tr>
            <td>Panel fotowoltaiczny</td>
            <td>
              <select id='panel_type'>
                <option value={"Null"}></option>
                {
                panels_list.map((pan, i) => (<option key={i} value={pan}>{pan}</option>))
                }
              </select>
            </td>
      </tr>
      <tr>
            <td>Czy chcesz zmodyfikować dobraną instalację?: </td>
            <td>
              <select id='modify' onChange={(e)=>Set_bmodify(e.target.value)}>
                <option value={"Null"}></option>
                <option value={"Nie"}>Nie</option>
                <option value={"Tak"}>Tak</option>
              </select>
            </td>
      </tr>
      {modified_context}
    </table>
    </div>
  );
}

export default Form;
