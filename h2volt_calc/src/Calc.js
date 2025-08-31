import { useEffect, useState } from 'react'
import './NavBar.css'
function NavBar({
  user_type,
  region,
  way_to_tell_cost,
  resident_number,
  period,
  consumption,
  cost_brutto,
  surface_area,
  panels_orientation,
  roof_type,
  roof_placement,
  roof_angle,
  panel_name,
  bmodify,
  panels_count,
  inwerter_type,
}) {

  let [year_consumption, Set_year_consumption] = useState("")
  let [year_cost_brutto, Set_year_cost_brutto] = useState("")
  let [kWh_brutto_cost, Set_kWh_brutto_cost] = useState("")

  let shining_sum_dict = {
    "Dolnośląskie": 1100,
    "Kujawsko-pomorskie": 1050,
    "Lubelskie":1100,
    "Lubuskie":1050,
    "Łódzkie":1050,
    "Małopolskie":1100,
    "Mazowieckie":1050,
    "Opolskie":1100,
    "Podkarpackie":1100,
    "Podlaskie":1000,
    "Pomorskie":1000,
    "Śląskie":1050,
    "Świętokrzyskie":1050,
    "Warmińsko-mazurskie":1000,
    "Wielkopolskie":1050,
    "Zachodniopomorskie":1000,
  }

  let period_dict = {
    "miesiąc": 12,
    "kwartał": 4,
    "rok": 1
  }

  useEffect(()=>{
      if(way_to_tell_cost === "Liczba mieszkańców budynku")
      {
        Set_year_consumption(resident_number * 820)
        Set_year_cost_brutto("")
        Set_kWh_brutto_cost("")
      }
      else if(way_to_tell_cost === "Rachunek za energię elektryczną")
      {
        if(period !== "")
        {
          if(consumption > 0)
            Set_year_consumption(consumption * period_dict[period])
          else
            Set_year_consumption("")

          if(cost_brutto > 0)
            Set_year_cost_brutto(cost_brutto * period_dict[period])
          else
            Set_year_cost_brutto("")

          if(cost_brutto>0 && consumption > 0)
            Set_kWh_brutto_cost(cost_brutto/consumption)
          else
            Set_kWh_brutto_cost("")

        }
        else
        {
          Set_year_consumption("")
          Set_year_cost_brutto("")
          Set_kWh_brutto_cost("")
        }
      }
      else{
        Set_year_consumption("")
        Set_year_cost_brutto("")
        Set_kWh_brutto_cost("")
      }
  }, [way_to_tell_cost, resident_number, period, consumption, cost_brutto])

  return (
    <div id='calc'>
        <table>
          <tr>
            <td>
              <b><p>Średnia suma energii słonecznej</p></b>
              {region!=="" && <p>{shining_sum_dict[region]} kWh/m<sup>2</sup></p>}
            </td>
            <td>
              <b><p>Konieczna ilość paneli</p></b>
            </td>
          </tr>
          <tr>
            <td>
              <b><p>Moc szczytowa</p></b>
            </td>
            <td>
              <b><p>Moc szacowana</p></b>
            </td>
          </tr>
          <tr>
            <td>
              <b><p>Konsumpcja energii</p></b>
            </td>
            <td>
              <b><p>Roczne zużycie energii</p></b>
              {year_consumption!==""&& year_consumption!==0&&<p>{year_consumption} kWh/m<sup>2</sup></p>}
            </td>
          </tr>
          <tr>
            <td>
              <b><p>Roczny koszt energii brutto</p></b>
              {year_cost_brutto!=="" && year_cost_brutto!==0&&<p>{year_cost_brutto} zł</p>}
            </td>
            <td>
              <b><p>Średni roczny koszt energii brutto</p></b>
              {kWh_brutto_cost!==0&&kWh_brutto_cost!==""&&<p>{kWh_brutto_cost} zł</p>}
            </td>
          </tr>
          <tr>
            <td>
              <b><p>Roczna oszczędność i przychód ze sprzedaży nadwyżek</p></b>
            </td>
            <td>
              <b><p>Okres zwrotu instalacji jeśli cena nie wzrośnie</p></b>
            </td>
          </tr>
        </table>
    </div>
  );
}

export default NavBar;
