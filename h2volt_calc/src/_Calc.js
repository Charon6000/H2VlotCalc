import { useEffect, useState } from 'react'
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Table from 'react-bootstrap/Table';

function _Calc({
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
  //wyniki obliczen
  let [year_consumption, Set_year_consumption] = useState("")
  let [year_cost_brutto, Set_year_cost_brutto] = useState("")
  let [kWh_brutto_cost, Set_kWh_brutto_cost] = useState("")
  let [panels_force, Set_panels_force] = useState("")

  //słowniki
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

  //obliczenia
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

  useEffect(()=>{
    if(period === "miesiąc")
    {
      if(cost_brutto >0)
      {
        if(panels_orientation === "wschód" || panels_orientation === "zachód")
          Set_panels_force(cost_brutto*12*2/1000)
        else if(panels_orientation === "")
          Set_panels_force("")
        else
          Set_panels_force(cost_brutto*12*2/800)
      }
      else
        Set_panels_force("0")
    }
    else if(period === "rok")
    {
      if(cost_brutto > 0)
      {
        if(panels_orientation === "wschód" || panels_orientation === "zachód")
          Set_panels_force(cost_brutto*1.2/1000)
        else if(panels_orientation === "")
          Set_panels_force("")
        else
          Set_panels_force(cost_brutto*1.2/800)
      }
      else
        Set_panels_force("")
    }
    else if(period === "kwartał")
    {
      if(cost_brutto > 0)
      {
        if(panels_orientation === "wschód" || panels_orientation === "zachód")
          Set_panels_force(cost_brutto*3*2/1000)
        else if(panels_orientation === "")
          Set_panels_force("")
        else
          Set_panels_force(cost_brutto*3*2/800)
      }
      else
        Set_panels_force("")
    }
    else
    {
      Set_panels_force("")
    }
  }, [period, cost_brutto, panels_orientation])

  return (
    <Container id="calc">
      <Card className="shadow border-0 d-flex">
        <Card.Header className="bg-primary text-white fw-bold">
          Podsumowanie Kalkulacji
        </Card.Header>
        <Card.Body>
          <Table striped bordered hover responsive className="align-middle">
            <tbody>
              <tr>
                <td><b>Średnia suma energii słonecznej</b></td>
                <td>{region!=="" && `${shining_sum_dict[region]} kWh/m²`}</td>
              </tr>
              <tr>
                <td><b>Konieczna ilość paneli</b></td>
                <td>-</td>
              </tr>
              <tr>
                <td><b>Moc szczytowa</b></td>
                <td>-</td>
              </tr>
              <tr>
                <td><b>Moc szacowana</b></td>
                <td>{panels_force!=="" && panels_force!==0 && `${panels_force} kWh`}</td>
              </tr>
              <tr>
                <td><b>Konsumpcja energii</b></td>
                <td>-</td>
              </tr>
              <tr>
                <td><b>Roczne zużycie energii</b></td>
                <td>{year_consumption!=="" && year_consumption!==0 && `${year_consumption} kWh/m²`}</td>
              </tr>
              <tr>
                <td><b>Roczny koszt energii brutto</b></td>
                <td>{year_cost_brutto!=="" && year_cost_brutto!==0 && `${year_cost_brutto} zł`}</td>
              </tr>
              <tr>
                <td><b>Średni roczny koszt energii za kWh brutto</b></td>
                <td>{kWh_brutto_cost!==0 && kWh_brutto_cost!=="" && `${kWh_brutto_cost.toFixed(2)} zł`}</td>
              </tr>
              <tr>
                <td><b>Roczna oszczędność i przychód ze sprzedaży nadwyżek</b></td>
                <td>-</td>
              </tr>
              <tr>
                <td><b>Okres zwrotu instalacji</b></td>
                <td>-</td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default _Calc;
