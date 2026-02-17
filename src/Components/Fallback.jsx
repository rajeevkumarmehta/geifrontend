import * as React from "react";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";

export default function Variants() {
  return (
    <Stack
      spacing={1}
      sx={{
        padding: "4rem 0 ",
      }}
    >
      {/* For variant="text", adjust the height via font-size */}
      <Skeleton variant="text" width={"40%"} height={90} />
      <Skeleton variant="text" width={"70%"} height={90} />
      <Skeleton
        variant="table"
        width={"100%"}
        height={300}
        sx={{ fontSize: "3rem", borderRadius: "7px" }}
      />
      {/* <Skeleton variant="text" sx={{ fontSize: "3rem" }} />
      <Skeleton variant="text" sx={{ fontSize: "3rem" }} />
      <Skeleton variant="text" sx={{ fontSize: "3rem" }} />
      <Skeleton variant="text" sx={{ fontSize: "3rem" }} />
      <Skeleton variant="text" sx={{ fontSize: "3rem" }} /> */}

      {/* For other variants, adjust the size with `width` and `height` */}
      {/* <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="rectangular" width={210} height={60} />
      <Skeleton variant="rounded" width={210} height={60} /> */}
    </Stack>
  );
}
