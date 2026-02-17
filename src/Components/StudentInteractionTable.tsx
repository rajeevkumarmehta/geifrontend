// import React, { useEffect } from "react";
import {
  TableBody,
  Table,
  TableContainer,
  TableRow,
  TableCell,
  Typography,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
} from "@mui/material";
import "../Pages/University/University.css";
const TableStudent = (props: any) => {
  const { radioValues, handleRadioChange } = props;
  return (
    <TableContainer className="table-container" component={Paper} elevation={6}>
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle1" className="radio-option" sx={{ fontSize: "15px" }}>
              Probability of Conversion<span className="required-sign">*</span>
              </Typography>
            </TableCell>
            <TableCell>
              <FormControl component="fieldset">
                <RadioGroup
                  row
                  className="radio-group"
                  value={radioValues?.probability}
                  onChange={(e) =>
                    handleRadioChange("probability", e.target.value)
                  }
                >
                  <FormControlLabel
                    className="radio-btn-text"
                    value="High"
                    control={<Radio required className="radio" />}
                    label="High"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value="Medium"
                    control={<Radio required className="radio" />}
                    label="Medium"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value="Low"
                    control={<Radio required className="radio" />}
                    label="Low"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value="Not Eligible"
                    control={<Radio required className="radio" />}
                    label="Not Eligible"
                  />
                </RadioGroup>
              </FormControl>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle1" className="radio-option">Apply<span className="required-sign" style={{ color: '#d5263f', fontSize: "18px" }}>*</span></Typography>
            </TableCell>
            <TableCell>
              <FormControl component="fieldset" required>
                <RadioGroup
                  row
                  value={radioValues?.apply}
                  className="radio-group"
                  onChange={(e) => handleRadioChange("apply", e.target.value)}
                >
                  <FormControlLabel
                    className="radio-btn-text"
                    value="Aug Nov 25"
                    control={<Radio required className="radio" />}
                    label="Aug Nov 25"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value="Dec Mar 26"
                    control={<Radio required className="radio" />}
                    label="Dec Mar 26"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value="Apr Jul 26"
                    control={<Radio required className="radio" />}
                    label="Apr Jul 26"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value="Future Prospect"
                    control={<Radio required className="radio" />}
                    label="Future Prospect"
                  />
                </RadioGroup>
              </FormControl>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle1" className="radio-option">
                Application Fee Waiver
              </Typography>
            </TableCell>
            <TableCell>
              <FormControl component="fieldset">
                <RadioGroup
                  row
                  className="radio-group"
                  value={radioValues?.applicationFeeWaiver}
                  onChange={(e) =>
                    handleRadioChange(
                      "applicationFeeWaiver",
                      JSON.parse(e.target.value)
                    )
                  }
                >
                  <FormControlLabel
                    className="radio-btn-text"
                    value={true}
                    control={<Radio className="radio" />}
                    label="Yes"

                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value={false}
                    control={<Radio className="radio" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle1" className="radio-option">
                Eligible for Scholarship
              </Typography>
            </TableCell>
            <TableCell>
              <FormControl component="fieldset">
                <RadioGroup
                  row
                  className="radio-group"
                  value={radioValues?.scholarship}
                  onChange={(e) =>
                    handleRadioChange("scholarship", JSON.parse(e.target.value))
                  }
                >
                  <FormControlLabel
                    className="radio-btn-text"
                    value={true}
                    control={<Radio className="radio" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value={false}
                    control={<Radio className="radio" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle1" className="radio-option">Already an Applicant</Typography>
            </TableCell>
            <TableCell>
              <FormControl component="fieldset">
                <RadioGroup
                  row
                  className="radio-group"
                  value={radioValues?.alreadyAnApplicant}
                  onChange={(e) =>
                    handleRadioChange(
                      "alreadyAnApplicant",
                      JSON.parse(e.target.value)
                    )
                  }
                >
                  <FormControlLabel
                    className="radio-btn-text"
                    value={true}
                    control={<Radio className="radio" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value={false}
                    control={<Radio className="radio" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle1" className="radio-option">Eligible for English Language Waiver</Typography>
            </TableCell>
            <TableCell>
              <FormControl component="fieldset">
                <RadioGroup
                  row
                  className="radio-group"
                  value={radioValues?.englishLangWaiver}
                  onChange={(e) =>
                    handleRadioChange(
                      "englishLangWaiver",
                      JSON.parse(e.target.value)
                    )
                  }
                >
                  <FormControlLabel
                    className="radio-btn-text"
                    value={true}
                    control={<Radio className="radio" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value={false}
                    control={<Radio className="radio" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <Typography variant="subtitle1" className="radio-option">Holding Offer</Typography>
            </TableCell>
            <TableCell>
              <FormControl component="fieldset">
                <RadioGroup
                  row
                  className="radio-group"
                  value={radioValues?.holdingOffer}
                  onChange={(e) =>
                    handleRadioChange(
                      "holdingOffer",
                      JSON.parse(e.target.value)
                    )
                  }
                >
                  <FormControlLabel
                    className="radio-btn-text"
                    value={true}
                    control={<Radio className="radio" />}
                    label="Yes"
                  />
                  <FormControlLabel
                    className="radio-btn-text"
                    value={false}
                    control={<Radio className="radio" />}
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer >
  );
};

export default TableStudent;
