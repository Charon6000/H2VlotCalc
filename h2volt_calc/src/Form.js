import './Form.css'
import { useEffect, useState } from 'react';

function Form({user_type, Set_user_type}) {
  // Do formularza
  let [region, Set_region] = useState("")
  let [way_to_tell_cost, Set_way_to_tell_cost] = useState("")
  let [resident_number, Set_resident_number] = useState("")
  let [period, Set_period] = useState("")
  let [consumption, Set_consumption] = useState("")
  let [cost_brutto, Set_cost_brutto] = useState("")
  let [surface_area, Set_surface_area] = useState("")
  let [panels_orientation, Set_panels_orientation] = useState("")
  let [roof_type, Set_roof_type] = useState("")
  let [roof_placement, Set_roof_placement] = useState("")
  let [roof_angle, Set_roof_angle] = useState("")
  let [panel_name, Set_panel_name] = useState("")
  let [bmodify, Set_bmodify] = useState("")
  let [panels_count, Set_panels_count] = useState("")
  let [inwerter_type, Set_inwerter_type] = useState("")

  // Do rozszerzania kontekstu
  let [cost_type_context, Set_cost_type_context] = useState("")
  let [roof_placement_context, Set_roof_placement_context] = useState("")
  let [modify_context, Set_modify_context] = useState("")

// listy żeby szybciej wyświetlać i może potem podłączyć do bazy danych czy coś
  let region_list = [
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
            "Zachodniopomorskie",
          ]

  let panels_orientations_list =[
      "wschód",
      "zachód",
      "południe",
      "południowy zachód",
      "południowy wschód",
    ]

  let roof_placement_list = [
      "dach płaski",
      "dach pochyły",
      "dach grunt",
    ]

  let roof_type_list =[
      "blachodachówka",
      "dachówka",
      "blacha na rąbek",
      "blacha trapezowa",
      "gont bitumiczny"
    ]

  let panel_name_list = [
        "Solar1",
        "Ultra volt v3",
      ]

  let inwerter_type_list = [
      "1,0 kW 1-fazowy",
      "2,0 kW 1-fazowy",
      "3,0 kW 1-fazowy",
      "3,0 kW 3-fazowy",
      "5,0 kW 3-fazowy",
      "6,0 kW 3-fazowy",
      "8,0 kW 3-fazowy",
      "10,0 kW 3-fazowy"
    ]

  // rozszerzanie kontekstów zależnie od tego co zostało wybrane
  useEffect(()=>{
    Set_cost_type_context("")
    if(way_to_tell_cost === "Liczba mieszkańców budynku")
      {
        Set_cost_type_context(
          <tr>
            <td>Liczba mieszkańców budynku</td>
            <td>
              <input type='number' onChange={(e)=>{Set_resident_number(e.target.value)}}/>
            </td>
          </tr>
        );
      }
      else if(way_to_tell_cost === "Rachunek za energię elektryczną")
      {
        Set_cost_type_context([
          (<tr>
            <td>Okres jaki pokrywa rachunek za energię</td>
            <td>
              <select id='period' onChange={(e)=>{Set_period(e.target.value)}}>
                <option value={""}></option>
                <option value={"miesiąc"}>miesiąc</option>
                <option value={"kwartał"}>kwartał</option>
                <option value={"rok"}>rok</option>
              </select>
            </td>
          </tr>),
          (<tr>
            <td>Zużycie energii elektrycznej w danym okresie</td>
            <td>
              <input type='number'onChange={(e)=>{Set_consumption(e.target.value)}}/>
            </td>
          </tr>),
          (<tr>
            <td>Kwota brutto z rachunku w wybranym okresie</td>
            <td>
              <input type='number'onChange={(e)=>{Set_cost_brutto(e.target.value)}}/>
            </td>
          </tr>)
          ])
      }
  }, [way_to_tell_cost])

  useEffect(()=>{
    Set_roof_placement_context("")
    if(roof_placement === "dach pochyły")
    {
      Set_roof_placement_context([
        (<tr>
            <td>Kąt nachylenia dachu</td>
            <td>
              <select id='roof_angle' onChange={(e)=>{Set_roof_angle(e.target.value)}}>
                <option value={""}></option>
                <option value={"30"}>30</option>
                <option value={"45"}>45</option>
                <option value={"60"}>60</option>
              </select>
            </td>
          </tr>),
          (<tr>
              <td>Rodzaj pokrycia dachu</td>
                <td>
                  <select id='roof_type' onChange={(e)=>{Set_roof_type(e.target.value)}}>
                    <option value={""}></option>
                    {
                    roof_type_list.map((rt, i) => (<option key={i} value={rt}>{rt}</option>))
                    }
                  </select>
              </td>
            </tr>),
      ])
    }
  }, [roof_placement])

  useEffect(()=>{
    if(bmodify === "Tak")
    {
      Set_modify_context([
        (<tr>
              <td>Ilość paneli</td>
                <td>
                  <input type='number' onChange={(e)=>{Set_panels_count(e.target.value)}}/>
              </td>
            </tr>),
          (<tr>
              <td>Typ inwertera</td>
                <td>
                  <select id='inwerter_type' onChange={(e)=>{Set_inwerter_type(e.target.value)}}>
                    <option value={""}></option>
                    {
                    inwerter_type_list.map((inty, i) => (<option key={i} value={inty}>{inty}</option>))
                    }
                  </select>
              </td>
            </tr>)
      ])
    }
  }, [bmodify])

  // zwracanie pełnego formularza
  return (
    <div id="form">
    <table>
      <tr>
        <td>Typ użytkownika:</td>
        <td>
            <select id='user_type' onChange={(e)=>{Set_user_type(e.target.value)}}>
            <option value={""}></option>
            <option value={"Gospodarstwo domowe"}>Gospodarstwo domowe</option>
            <option value={"Firma"}>Firma</option>
            </select>
        </td>
      </tr>
      <tr>
        <td>Województwo:</td>
        <td>
          <select id='region' onChange={(e)=>{Set_region(e.target.value)}}>
            <option value={""}></option>
            {
            region_list.map((reg, i) => (<option key={i} value={reg}>{reg}</option>))
            }
          </select>
        </td>
      </tr>
      <tr>
        <td>Typ użytkownika:</td>
        <td>
            <select id='way_to_tell_cost' onChange={(e) => Set_way_to_tell_cost(e.target.value)}>
              <option value={""}></option>
              <option value={"Rachunek za energię elektryczną"}>Rachunek za energię elektryczną</option>
              <option value={"Liczba mieszkańców budynku"}>Liczba mieszkańców budynku</option>
            </select>
        </td>
      </tr>
      {cost_type_context}
      <tr>
            <td>Powierzchnia</td>
            <td>
              <input type='number' onChange={(e)=>{Set_surface_area(e.target.value)}}/>
            </td>
      </tr>
      <tr>
            <td>Orientacja paneli</td>
            <td>
              <select id='panels_orientation' onChange={(e)=>{Set_panels_orientation(e.target.value)}}>
                <option value={""}></option>
                {
                panels_orientations_list.map((or, i) => (<option key={i} value={or}>{or}</option>))
                }
              </select>
            </td>
      </tr>
      <tr>
            <td>Miejsce zabudowy</td>
            <td>
              <select id='instalation_place' onChange={(e) => Set_roof_placement(e.target.value)}>
                <option value={"Null"}></option>
                {
                roof_placement_list.map((place, i) => (<option key={i} value={place}>{place}</option>))
                }
              </select>
            </td>
      </tr>
      {roof_placement_context}
      <tr>
            <td>Panel fotowoltaiczny</td>
            <td>
              <select id='panel_type' onChange={(e)=>{Set_panel_name(e.target.value)}}>
                <option value={""}></option>
                {
                panel_name_list.map((pan, i) => (<option key={i} value={pan}>{pan}</option>))
                }
              </select>
            </td>
      </tr>
      <tr>
            <td>Czy chcesz zmodyfikować dobraną instalację?: </td>
            <td>
              <select id='modify' onChange={(e)=>Set_bmodify(e.target.value)}>
                <option value={""}></option>
                <option value={"Nie"}>Nie</option>
                <option value={"Tak"}>Tak</option>
              </select>
            </td>
      </tr>
      {modify_context}
    </table>
    {user_type}
    {region}
    {way_to_tell_cost}
    {resident_number}
    {period}
    {consumption}
    {cost_brutto}
    {surface_area}
    {panels_orientation}
    {roof_placement}
    {roof_angle}
    {panel_name}
    {bmodify}
    {panels_count}
    {inwerter_type}
    </div>
  );
}

export default Form;
