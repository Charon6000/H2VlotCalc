import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import _Form from './_Form';
import _Calc from './_Calc';
import { useState } from 'react';
import { ProgressBar } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() { 
  let [user_type, Set_user_type] = useState("");
  let [region, Set_region] = useState("");
  let [way_to_tell_cost, Set_way_to_tell_cost] = useState("");
  let [resident_number, Set_resident_number] = useState("");
  let [period, Set_period] = useState("");
  let [consumption, Set_consumption] = useState("");
  let [cost_brutto, Set_cost_brutto] = useState("");
  let [surface_area, Set_surface_area] = useState("");
  let [surface_shadows, Set_surface_shadows] = useState(false);
  let [panels_orientation, Set_panels_orientation] = useState("");
  let [roof_type, Set_roof_type] = useState("");
  let [roof_placement, Set_roof_placement] = useState("");
  let [roof_angle, Set_roof_angle] = useState("");
  let [panel_name, Set_panel_name] = useState("");
  let [bmodify, Set_bmodify] = useState("Nie");
  let [panels_count, Set_panels_count] = useState("");
  let [inwerter_type, Set_inwerter_type] = useState("");
  let [progress, Set_progress] = useState(0);

  return (
    <div className="container py-5 min-vh-100">
  <div className="text-center mb-5">
    <h1 className="fw-bold text-primary">Kalkulator Fotowoltaiki</h1>
    <p className="text-muted">Wprowadź dane i sprawdź oszczędności</p>
      <ProgressBar now={progress} label={`${progress}%`} style={{height:'30px', fontSize:'20px'}}/>
  </div>

  <div className="row g-4 h-100">
    <div className="col-md-6 d-flex">
      <div className="card shadow-lg border-0 w-100 h-100">
        <_Calc
          user_type={user_type}
          region={region}
          way_to_tell_cost={way_to_tell_cost}
          resident_number={resident_number}
          period={period}
          consumption={consumption}
          cost_brutto={cost_brutto}
          surface_area={surface_area}
          surface_shadows={surface_shadows}
          panels_orientation={panels_orientation}
          roof_type={roof_type}
          roof_placement={roof_placement}
          roof_angle={roof_angle}
          panel_name={panel_name}
          bmodify={bmodify}
          panels_count={panels_count}
          inwerter_type={inwerter_type}
          progress={progress}
        />
      </div>
    </div>

    <div className="col-md-6 d-flex">
      <div className="card shadow-lg border-0 w-100 h-100 overflow-auto">
        <_Form
          user_type={user_type}
          region={region}
          way_to_tell_cost={way_to_tell_cost}
          resident_number={resident_number}
          period={period}
          consumption={consumption}
          cost_brutto={cost_brutto}
          surface_area={surface_area}
          surface_shadows={surface_shadows}
          panels_orientation={panels_orientation}
          roof_type={roof_type}
          roof_placement={roof_placement}
          roof_angle={roof_angle}
          panel_name={panel_name}
          bmodify={bmodify}
          panels_count={panels_count}
          inwerter_type={inwerter_type}
          progress={progress}
          Set_progress={Set_progress}
          Set_user_type={Set_user_type}
          Set_region={Set_region}
          Set_way_to_tell_cost={Set_way_to_tell_cost}
          Set_resident_number={Set_resident_number}
          Set_period={Set_period}
          Set_consumption={Set_consumption}
          Set_cost_brutto={Set_cost_brutto}
          Set_surface_area={Set_surface_area}
          Set_surface_shadows={Set_surface_shadows}
          Set_panels_orientation={Set_panels_orientation}
          Set_roof_type={Set_roof_type}
          Set_roof_placement={Set_roof_placement}
          Set_roof_angle={Set_roof_angle}
          Set_panel_name={Set_panel_name}
          Set_bmodify={Set_bmodify}
          Set_panels_count={Set_panels_count}
          Set_inwerter_type={Set_inwerter_type}
        />
      </div>
    </div>
  </div>
</div>

  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);

reportWebVitals();
