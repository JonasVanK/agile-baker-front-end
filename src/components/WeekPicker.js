import React, { useState } from 'react';
import {
  addDays,
  addWeeks,
  endOfWeek,
  format,
  isToday,
  startOfISOWeek,
  startOfWeek,
  subWeeks,
  isSameDay,
} from 'date-fns';
import { Box, Button, Stack, Typography } from '@mui/material';
import { styled } from '@mui/system';

const WeekPickerContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  paddingBottom: '10%',
  height: '50%',
  gap: 10,
});

const WeekDaysContainer = styled(Box)({
  display: 'flex',
  justifyContent: 'space-around',
  gap: 10,
});

const DayContainer = styled(Box)({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
});

const CustomWeekPicker = ({ onDaySelect }) => {
  const [currentWeekStart, setCurrentWeekStart] = useState(
    startOfISOWeek(new Date())
  );
  const [selectedDate, setSelectedDate] = useState(null);
  const today = new Date();

  const handlePreviousWeek = () => {
    setCurrentWeekStart((prev) => subWeeks(prev, 1));
  };

  const handleNextWeek = () => {
    setCurrentWeekStart((prev) => addWeeks(prev, 1));
  };

  const daysInWeek = Array.from({ length: 7 }, (_, i) =>
    addDays(currentWeekStart, i)
  );

  const handleDaySelect = (day) => {
    setSelectedDate(day);
    onDaySelect(day);
  };

  return (
    <WeekPickerContainer>
      {/* Week Navigation */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Button
          color="secondary"
          variant="contained"
          onClick={handlePreviousWeek}
          sx={{ mx: 2 }}
        >
          Vorige week
        </Button>
        <Typography variant="h6" component="span">
          {format(currentWeekStart, 'MMMM yyyy')}
        </Typography>
        <Button
          color="secondary"
          variant="contained"
          onClick={handleNextWeek}
          sx={{ mx: 2 }}
        >
          Volgende week
        </Button>
      </Box>

      {/* Days in Week */}
      <WeekDaysContainer>
        {daysInWeek.map((day) => (
          <DayContainer key={day.toISOString()}>
            <Typography
              sx={{
                mb: 1,
                borderBottom: 'solid 4px',
                ...(isToday(day)
                  ? {
                      borderColor: 'secondary.main',
                    }
                  : {
                      borderColor: 'primary.main',
                    }),
              }}
            >
              {format(day, 'eee')}
            </Typography>
            <Button
              variant={isSameDay(day, selectedDate) ? 'contained' : 'outlined'}
              // variant="outlined"
              color={isSameDay(day, selectedDate) ? 'secondary' : 'black'}
              onClick={() => handleDaySelect(day)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-around',
                alignItems: 'center',
                height: '15vh',
                scale: isSameDay(day, selectedDate) ? '1.1' : '1',
                transition: '0.3s',
              }}
            >
              <Typography>{format(day, 'd')}</Typography>
            </Button>
          </DayContainer>
        ))}
      </WeekDaysContainer>
    </WeekPickerContainer>
  );
};

export default CustomWeekPicker;
