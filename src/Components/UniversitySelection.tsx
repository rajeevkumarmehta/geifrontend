import {
  Box,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Paper,
  Select,
  Table,
  TableContainer,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import ButtonClick from "./Buttons/ButtonClick";
import { styled } from "@mui/system";
import ListItemText from "@mui/material/ListItemText";
import "./Common.css";
import Loader from "../Components/Loader"

const StyledTableContainer = styled(TableContainer)({
  maxHeight: 300,
});

const UniversitySelection = (props: any) => {
  const {
    selectedOptions,
    setSelectedOptions,
    availableCountries,
    availableSpecializations,
    handleCountryChange,
    handleSpecializationChange,
    handleSelect,
    handleClearFilter,
    selectedUniversities,
    handleCheckboxChange,
    appliedUniversity,
    eventCountryDesk,
    handleCheckboxChangeSecond,
    handleSubmit,
    isLoaderRunning,
    isButtonLoading,
    universityCheckboxMark,
    countryDeskCheckboxMark,
  } = props;

  // console.log("=>>", selectedOptions)

  return (
    <div className="inner-selection">
      <Grid container mt={1}>
        <Grid item md={4} xs={12}>
          <FormControl className="form-control">
            <InputLabel
              id="global-multiple-checkbox-label"
              className="country-box"
            >
              Country
            </InputLabel>
            <Select
              labelId="global-multiple-checkbox-label"
              id="global-multiple-checkbox"
              multiple
              value={selectedOptions?.country}
              onChange={handleCountryChange}
              color="error"
              input={<OutlinedInput label="Country" />}
              renderValue={(selected) => (selected as string[]).join(", ")}
            >
              <MenuItem value={availableCountries.map((item: any) => item?.country)}>
                <Checkbox
                  sx={{
                    // color: "#D5263F",
                    "&.Mui-checked": {
                      color: "#D5263F",
                    },
                  }}
                  checked={selectedOptions?.country?.length === availableCountries?.length}
                />
                <ListItemText secondary='Select All' />
              </MenuItem>
              {availableCountries?.map((item: any, index: any) => (
                <MenuItem key={index} value={item?.country}>
                  <Checkbox
                    sx={{
                      // color: "#D5263F",
                      "&.Mui-checked": {
                        color: "#D5263F",
                      },
                    }}
                    checked={
                      selectedOptions?.country.indexOf(item?.country) > -1
                    }
                  />
                  <ListItemText primary={item?.country} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item md={4} xs={12}>
          <FormControl className="form-control" sx={{ marginLeft: '20px' }}>
            <InputLabel
              id="global-multiple-checkbox-label"
              className="specialization-box"
            >
              Specialization
            </InputLabel>
            <Select
              labelId="global-multiple-checkbox-label"
              id="global-multiple-checkbox"
              multiple
              value={selectedOptions?.special}
              onChange={handleSpecializationChange}
              color="error"
              input={<OutlinedInput label="Specialization" />}
              renderValue={(selected) => (selected as string[]).join(", ")}
            >
              {availableSpecializations?.map((item: any, index: any) => (
                <MenuItem key={index} value={item?.title}>
                  <Checkbox
                    sx={{
                      // color: "#D5263F",
                      "&.Mui-checked": {
                        color: "#D5263F",
                      },
                    }}
                    checked={selectedOptions?.special.indexOf(item?.title) > -1}
                  />
                  <ListItemText primary={item?.title} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item md={2} xs={12} className="apply-container">
          <ButtonClick
            onClick={handleClearFilter}
            variant="contained"
            className="button apply-button"
            name="Clear"
            hover="#D5263F"
          />
        </Grid>
        <Grid item md={2} xs={12} className="apply-container">
          <ButtonClick
            onClick={handleSelect}
            variant="contained"
            className="button apply-button"
            name="Apply"
            hover="#D5263F"
          />
        </Grid>
      </Grid>
      {selectedUniversities?.length === 0 ? (
        <Typography
          variant="subtitle1"
          sx={{ padding: "2rem 0 0 0" }}
          color="red"
        >
          No university found based on the search criteria. Please change the
          criteria to shortlist the universities.
        </Typography>
      ) : (
        <Typography
          variant="subtitle1"
          sx={{ padding: "2rem 0" }}
          color="red"
        >
          The following universities offer your subject. They appear in order of
          highest eligibility criteria at the top. Select your options based on
          your last achieved marks and the order of the Partners.
        </Typography>
      )}
      <form onSubmit={handleSubmit}>
        <StyledTableContainer
          //@ts-ignore
          component={Paper}
          className="table-container"
        >
          <Table className="table" aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>
                  <b>Select</b>
                </TableCell>
                <TableCell align="left">
                  <b>University Name</b>
                </TableCell>
                <TableCell align="left">
                  <b>Country</b>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody className="table-body">
              {isLoaderRunning ? (
                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="row-cell"
                    component="th"
                    scope="row"
                    align="center"
                  >
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                      <Loader size="1.5rem" />
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                <>
                  {selectedUniversities?.length !== 0 ? (
                    selectedUniversities?.map((row: any) => {
                      return (
                        <TableRow key={row?.university} className="row-box">
                          <TableCell component="th" scope="row">
                            <Checkbox
                              sx={{
                                // color: "#D5263F",
                                "&.Mui-checked": {
                                  color: "#D5263F",
                                },
                              }}
                              onChange={handleCheckboxChange(
                                row?.university,
                                row?.compid,
                                row?.countryid
                              )}
                              // checked={universityCheckboxMark.includes(row?.university)}
                              checked={universityCheckboxMark.some((item: any) => item.toLowerCase().includes(row?.university.toLowerCase()))}
                            // disabled={appliedUniversity.includes(row?.university)}
                            />
                          </TableCell>
                          <TableCell align="left">{row?.university}</TableCell>
                          <TableCell align="left">{row?.country?.country}</TableCell>
                        </TableRow>
                      )
                    })
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        className="row-cell"
                        component="th"
                        scope="row"
                        align="center"
                      >
                        No records found
                      </TableCell>
                    </TableRow>
                  )}
                </>
              )}

            </TableBody>
          </Table>
        </StyledTableContainer >

        <Box className="checkbox-container">
          <Grid container>
            {eventCountryDesk?.length !== 0 ? (
              eventCountryDesk?.map((university: any, index: any) => {
                // console.log(countryDeskCheckboxMark,"=",university.university)
                return (
                  <Grid item className="checkbox" key={index}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          sx={{
                            // color: "#D5263F",
                            "&.Mui-checked": {
                              color: "#D5263F",
                            },
                          }}
                          onChange={handleCheckboxChangeSecond(
                            university?.university,
                            university?.compid,
                            university?.countryid
                          )}
                          // checked={countryDeskCheckboxMark.includes(university.university)}
                          checked={countryDeskCheckboxMark.some((item: any) => item.toLowerCase().includes(university.university.toLowerCase()))}
                        // disabled={appliedUniversity.includes(university.university)}
                        />
                      }
                      label={university?.university}
                    />
                  </Grid>
                )
              })
            ) : (
              <Typography
                variant="subtitle1"
                sx={{ padding: "2rem 0 0 0" }}
                color="red"
              >
                Country Desk is not available right now.
              </Typography>
            )}
          </Grid>
        </Box>
        <Box
          mt={2}
          p={2}
          display="flex"
          justifyContent="center"
          className="submit-container"
        >
          <ButtonClick
            type="submit"
            variant="contained"
            className="button submit"
            name="Submit"
            hover="#D5263F"
            sx={{ width: '130px' }}
            loading={isButtonLoading}
          />
        </Box>
      </form >
    </div >
  );
};
export default UniversitySelection;
