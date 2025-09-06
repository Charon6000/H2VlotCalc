import { useEffect, useState } from 'react';
import { Form, Button, ButtonGroup, Card, Row, Col } from 'react-bootstrap';


function _Form({
  user_type, Set_user_type, 
  region, Set_region, 
  way_to_tell_cost, Set_way_to_tell_cost,
  resident_number, Set_resident_number,
  period, Set_period,
  consumption, Set_consumption,
  cost_brutto, Set_cost_brutto,
  surface_area, Set_surface_area,
  surface_shadows, Set_surface_shadows,
  panels_orientation, Set_panels_orientation,
  roof_type, Set_roof_type,
  roof_placement, Set_roof_placement,
  roof_angle, Set_roof_angle,
  panel_name, Set_panel_name,
  bmodify, Set_bmodify,
  panels_count, Set_panels_count,
  inwerter_type, Set_inwerter_type,
  progress, Set_progress,
}) {
  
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

  let panel_name_list = [...Array(951 - 400).keys()].map(i => i + 400)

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
        Set_period("")
        Set_consumption(0)
        Set_cost_brutto(0)
        Set_cost_type_context(
          <Form.Group>
            <Form.Label>Liczba mieszkańców budynku</Form.Label>
            <Form.Select type="digit" onChange={(e)=>{Set_resident_number(e.target.value)}}>
            {[...Array(101 - 1).keys()].map((n, i) => (<option key={i} value={n}>{n}</option>))}
            </Form.Select>
          </Form.Group>
        );
      }
      else if(way_to_tell_cost === "Rachunek za energię elektryczną")
      {
        Set_resident_number(0)
        Set_cost_type_context([
          (<Form.Group>
            <Form.Label>Okres jaki pokrywa rachunek za energię</Form.Label>
              <Form.Select id='period' onChange={(e)=>{Set_period(e.target.value)}}>
                <option value={""}></option>
                <option value={"miesiąc"}>miesiąc</option>
                <option value={"kwartał"}>kwartał</option>
                <option value={"rok"}>rok</option>
              </Form.Select>
          </Form.Group>),
          ( <Form.Group>
              <Form.Label>Zużycie energii elektrycznej w danym okresie</Form.Label>
              <Form.Control type='number'onChange={(e)=>{Set_consumption(e.target.value)}}/>
            </Form.Group>
              ),
          (<Form.Group>
              <Form.Label>Kwota brutto z rachunku w wybranym okresie</Form.Label>
              <Form.Control type='number'onChange={(e)=>{Set_cost_brutto(e.target.value)}}/>
            </Form.Group>
            )
          ])
      }
      else
      {
        Set_cost_type_context("")
        Set_resident_number(0)
        Set_period("")
        Set_consumption(0)
        Set_cost_brutto(0)

      }
  }, [way_to_tell_cost])

  //info o dachu
  useEffect(()=>{
    Set_roof_placement_context("")
    if(roof_placement === "dach pochyły")
    {
      Set_roof_placement_context([
        (
        <Form.Group>
          <Form.Label>Kąt nachylenia dachu</Form.Label>
          <Form.Select id='roof_angle' onChange={(e)=>{Set_roof_angle(e.target.value)}}>
                <option value={""}></option>
                <option value={"30"}>30</option>
                <option value={"45"}>45</option>
                <option value={"60"}>60</option>
          </Form.Select>
        </Form.Group>),
          (<Form.Group>
          <Form.Label>Rodzaj pokrycia dachu</Form.Label>
          <Form.Select id='roof_type' onChange={(e)=>{Set_roof_type(e.target.value)}}>
                <option value={""}></option>
                {
                    roof_type_list.map((rt, i) => (<option key={i} value={rt}>{rt}</option>))
                }
          </Form.Select>
        </Form.Group>),
      ])
    }
    else{
      Set_roof_placement_context("")
      Set_roof_angle("")
      Set_roof_type("")
    }
  }, [roof_placement])

  //Modyfikacje przez użytkownika
  useEffect(()=>{
    if(bmodify === "Tak")
    {
      Set_modify_context([
        (<Form.Group>
          <Form.Label>Ilość paneli</Form.Label>
          <Form.Control type='number' onChange={(e)=>{Set_panels_count(e.target.value)}}/>
        </Form.Group>),
          (<Form.Group>
          <Form.Label>Typ inwertera</Form.Label>
          <Form.Select id='inwerter_type' onChange={(e)=>{Set_inwerter_type(e.target.value)}}>
                <option value={""}></option>
                {
                    inwerter_type_list.map((inty, i) => (<option key={i} value={inty}>{inty}</option>))
                }
          </Form.Select>
        </Form.Group>)
      ])
    }
    else{
      Set_modify_context("")
      Set_panels_count("")
      Set_inwerter_type("")
    }
  }, [bmodify])

  //progressbar
  useEffect(()=>{
    let list =[
    user_type,
    region,
    way_to_tell_cost,
    resident_number,
    period,
    consumption,
    cost_brutto,
    surface_area,
    panels_orientation,
    roof_placement,
    roof_angle,
    roof_type,
    panel_name,
    bmodify,
    panels_count,
    inwerter_type
  ]
    let length = list.length
    if(way_to_tell_cost === "Rachunek za energię elektryczną")
    {
      length -=1
    }
    else if(way_to_tell_cost === "Liczba mieszkańców budynku")
    {
      length -=3
    }

    if(roof_placement !== "dach pochyły")
    {
      length -=2
    }

    if(bmodify === "Nie")
    {
      length -=2
    }

    let point_value = Math.ceil(100/length)
    let progress_number = 0
    console.log(list)
    console.log(length)

    for(let i = 0; i<list.length;i++)
    {
      if(list[i] !== "" && list[i] !== 0)
        progress_number++
    }
    console.log(point_value)
    console.log(progress_number)

    let result = progress_number*point_value

    if(result > 100)
      Set_progress(100)
    else
      Set_progress(result)

    
  },[
    user_type,
    region,
    way_to_tell_cost,
    resident_number,
    period,
    consumption,
    cost_brutto,
    surface_area,
    panels_orientation,
    roof_placement,
    roof_angle,
    roof_type,
    panel_name,
    bmodify,
    panels_count,
    inwerter_type
  ])

  // zwracanie pełnego formularza
    return (
    <Card className="shadow border-0">
    {}
      <Card.Header className="bg-success text-white fw-bold">
        Formularz konfiguracji
      </Card.Header>
      <Card.Body>
        {/* Dane podstawowe */}
        <Form>
          <h5 className="mt-2">Dane podstawowe</h5>
          <Form.Group className="mb-3">
            <Form.Label>Typ użytkownika</Form.Label>
            <Form.Select onChange={(e) => Set_user_type(e.target.value)}>
              <option value={""}></option>
              <option value="Gospodarstwo domowe">Gospodarstwo domowe</option>
              <option value="Firma">Firma</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Województwo</Form.Label>
            <Form.Select onChange={(e) => Set_region(e.target.value)}>
              <option value={""}></option>
              {region_list.map((reg, i) => (
                <option key={i} value={reg}>{reg}</option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Koszty */}
          <h5 className="mt-4">Koszty</h5>
          <Form.Group className="mb-3">
            <Form.Label>Sposób podania kosztu</Form.Label>
            <Form.Select onChange={(e) => Set_way_to_tell_cost(e.target.value)}>
              <option value={""}></option>
              <option value="Rachunek za energię elektryczną">Rachunek za energię elektryczną</option>
              <option value="Liczba mieszkańców budynku">Liczba mieszkańców budynku</option>
            </Form.Select>
          </Form.Group>
          {cost_type_context}

          {/* Instalacja */}
          <h5 className="mt-4">Instalacja</h5>
          <Form.Group className="mb-3">
            <Form.Label>Powierzchnia [m²]</Form.Label>
            <Form.Control type="number" onChange={(e) => Set_surface_area(e.target.value)} />
          </Form.Group>
          <br/>
          <div className="form-check form-switch">
            <label className="form-check-label" htmlFor="flexSwitchCheckChecked">Czy wystepują zacienienia?</label>
            <input className="form-check-input" type="checkbox" id="flexSwitchCheckChecked" onChange={()=>Set_surface_shadows(!surface_shadows)}/>
          </div>
          <br/>
          <Form.Group className="mb-3">
            <Form.Label>Orientacja paneli</Form.Label>
            <Form.Select onChange={(e) => Set_panels_orientation(e.target.value)}>
              <option value={""}></option>
              {panels_orientations_list.map((or, i) => (
                <option key={i} value={or}>{or}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Miejsce zabudowy</Form.Label>
            <Form.Select onChange={(e) => Set_roof_placement(e.target.value)}>
              <option value={""}></option>
              {roof_placement_list.map((place, i) => (
                <option key={i} value={place}>{place}</option>
              ))}
            </Form.Select>
          </Form.Group>
          {roof_placement_context}
          <Form.Group className="mb-3">
            <Form.Label>Panel fotowoltaiczny [W]</Form.Label>
            <Form.Select onChange={(e) => Set_panel_name(e.target.value)}>
              <option value={""}></option>
              {panel_name_list.map((pan, i) => (
                <option key={i} value={pan}>{pan}</option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Modyfikacja */}
          <h5 className="mt-4">Modyfikacja instalacji</h5>
          <Form.Group className="mb-3">
            <Form.Label>Czy chcesz zmodyfikować instalację?</Form.Label>
            <div>
              <ButtonGroup>
                <Button variant="success" onClick={() => Set_bmodify("Tak")}>Tak</Button>
                <Button variant="danger" onClick={() => Set_bmodify("Nie")}>Nie</Button>
              </ButtonGroup>
            </div>
          </Form.Group>
          {modify_context}
        </Form>
      </Card.Body>
    </Card>
  );
}

export default _Form;
