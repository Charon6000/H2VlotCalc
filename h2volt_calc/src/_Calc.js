import { useEffect, useState } from 'react'
import {Container, Card, Table, Button, Collapse} from 'react-bootstrap';
import confetti from "canvas-confetti";
function _Calc({
  user_type,
  region,
  way_to_tell_cost,
  resident_number,
  period,
  consumption,
  cost_brutto,
  surface_area,
  surface_shadows,
  panels_orientation,
  roof_type,
  roof_placement,
  roof_angle,
  panel_name,
  bmodify,
  panels_count,
  inwerter_type,
  progress,
}) {
  //wyniki obliczen
  let [year_consumption, Set_year_consumption] = useState("")
  let [year_cost_brutto, Set_year_cost_brutto] = useState("")
  let [kWh_brutto_cost, Set_kWh_brutto_cost] = useState("")
  let [panels_force, Set_panels_force] = useState("")
  let [high_panels_force, Set_high_panels_force] = useState("")
  let [one_panel_force, Set_one_panel_force] = useState("")
  let [max_panels_count, Set_max_panels_count] = useState("")
  let [roof_usable_area, Set_roof_usable_area] = useState("")
  let [validation_offert, Set_validation_offert] = useState(false)

  const fireworks = ()=>{
    if(progress === 100)
    {
      const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];
      confetti({
          particleCount: 400,
          angle: 60,
          spread: 100,
          startVelocity: 70,
          origin: { x: 0, y: 0.9 },
          colors: colors,
        });

        confetti({
          particleCount: 400,
          angle: 120,
          spread: 100,
          startVelocity: 70,
          origin: { x: 1, y: 0.9 },
          colors: colors,
        });
    }
    else
    {
      Set_validation_offert(!validation_offert); 
    }
    
  }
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
  //Roczne zużycie
  //Roczny koszt brutto
  //kWh koszt brutto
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

  //Szacowana moc paneli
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

  //Użytkowa powierzchnia
  useEffect(()=>{
    if(surface_area !== "" && surface_shadows)
    {
      Set_roof_usable_area(Math.floor(surface_area*0.7*0.8))
    }
    else if(surface_area !== "" && !surface_shadows)
    {
        Set_roof_usable_area(Math.floor(surface_area*0.7))
    }
    else
      Set_roof_usable_area("")

  }, [surface_area, surface_shadows])

  //Szczytowa moc paneli
  useEffect(()=>{
    if(roof_usable_area>0)
    {
      Set_high_panels_force(roof_usable_area*230)
    }
    else{
      Set_high_panels_force("")
    }
  }, [roof_usable_area])

  //max liczba paneli
  useEffect(()=>{
    if(high_panels_force>0 && panel_name > 0)
    {
      Set_max_panels_count(Math.floor(high_panels_force/panel_name))
    }
    else{
      Set_max_panels_count("")
    }
  }, [high_panels_force, panel_name])

  //moc pojedynczego panelu
  useEffect(()=>{
    if(year_consumption>0 && panels_force>0 && panels_orientation !=="")
    {
      if(panels_orientation === "zachód" || panels_orientation ==="wschód")
        Set_one_panel_force((year_consumption/panels_force)*0.7)
      else
        Set_one_panel_force(year_consumption/panels_force)
    }
    else
      Set_one_panel_force("")

  }, [year_consumption, panels_force, panels_orientation])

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
                <td><b>Maksymalna ilość paneli</b></td>
                <td>{max_panels_count!=="" && max_panels_count>0 && `${max_panels_count} paneli`}</td>
              </tr>
              <tr>
                <td><b>Moc szczytowa</b></td>
                <td>{high_panels_force!=="" && high_panels_force>0 && `${high_panels_force} Wh`}</td>
              </tr>
              <tr>
                <td><b>Moc szacowana</b></td>
                <td>{panels_force!=="" && panels_force>0 && `${panels_force} kWh`}</td>
              </tr>
              <tr>
                <td><b>Moc fotowoltaiki</b></td>
                <td>{one_panel_force!=="" && one_panel_force>0 && `${one_panel_force.toFixed(1)} kWh`}</td>
              </tr>
              <tr>
                <td><b>Powierzchnia uzytkowa dachu</b></td>
                <td>{roof_usable_area!=="" && roof_usable_area>0 && `${roof_usable_area.toFixed(0)} m²`}</td>
              </tr>
              <tr>
                <td><b>Roczne zużycie energii</b></td>
                <td>{year_consumption!=="" && year_consumption>0 && `${year_consumption} kWh`}</td>
              </tr>
              <tr>
                <td><b>Roczny koszt energii brutto</b></td>
                <td>{year_cost_brutto!=="" && year_cost_brutto>0 && `${year_cost_brutto} zł`}</td>
              </tr>
              <tr>
                <td><b>Średni roczny koszt energii za kWh brutto</b></td>
                <td>{kWh_brutto_cost>0 && kWh_brutto_cost!=="" && `${kWh_brutto_cost.toFixed(2)} zł`}</td>
              </tr>
              <tr>
                <td><b>Roczna oszczędność i przychód ze sprzedaży nadwyżek</b></td>
                <td>-</td>
              </tr>
              <tr>
                <td><b>Koszt pojedynczego panelu</b></td>
                <td>-</td>
              </tr>
              <tr>
                <td><b>Koszt całej inwestycji</b></td>
                <td>-</td>
              </tr>
              <tr>
                <td><b>Okres zwrotu instalacji</b></td>
                <td>-</td>
              </tr>
            </tbody>
          </Table>
        </Card.Body>
      <Button onClick={()=>fireworks()} type='button' className='btn btn-danger btn-lg'>Stwórz ofertę</Button>
      </Card>
      <Collapse in={validation_offert}>
          <div id="example-collapse-text" style={{textAlign:'center', margin:'20px'}}>
            <p>Najpierw wypełnij formularz</p>
          </div>
      </Collapse>
    </Container>
  );
}

export default _Calc;
