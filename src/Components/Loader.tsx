import * as React from 'react';
import Stack from '@mui/material/Stack';
import CircularProgress from '@mui/material/CircularProgress';

export default function Loder({size,color}:any) {
  return (
    <Stack spacing={2} direction="row">
      <CircularProgress size={size} sx={{ color: color || '#d5263f' }}/>
    </Stack>
  );
}