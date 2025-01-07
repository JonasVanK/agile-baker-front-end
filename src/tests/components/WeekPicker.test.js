import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import WeekPicker from '../../components/WeekPicker';
import { format, startOfISOWeek, subWeeks } from 'date-fns';

describe('WeekPicker', () => {
  const mockOnDaySelect = jest.fn();

  beforeEach(() => {
    mockOnDaySelect.mockClear();
  });

  it('renders the week navigation buttons and current month/year', () => {
    render(<WeekPicker onDaySelect={mockOnDaySelect} />);

    // Check navigation buttons
    expect(screen.getByText(/Vorige week/i)).toBeInTheDocument();
    expect(screen.getByText(/Volgende week/i)).toBeInTheDocument();

    // Check current month and year
    const currentMonthYear = format(startOfISOWeek(new Date()), 'MMMM yyyy');
    expect(screen.getByText(currentMonthYear)).toBeInTheDocument();
  });

  it('renders the days of the week', () => {
    render(<WeekPicker onDaySelect={mockOnDaySelect} />);

    // Check all 7 days
    const days = screen.getAllByText(/^[a-z]{2}$/i); // Matches 'ma', 'di', 'wo', etc.
    expect(days).toHaveLength(7);
  });

  it('highlights the current day', () => {
    render(<WeekPicker onDaySelect={mockOnDaySelect} />);

    // Get today's date and find the matching button
    const today = format(new Date(), 'd');
    const todayButton = screen.getByRole('button', {
      name: today,
    });
    fireEvent.click(todayButton);

    // Ensure the button has a "selected" style
    expect(todayButton).toHaveStyle('height: 15vh');
  });

  it('calls onDaySelect with the correct date when a day is clicked', () => {
    render(<WeekPicker onDaySelect={mockOnDaySelect} />);

    const today = format(new Date(), 'd');

    // Simulate selecting a day
    const dayToSelect = screen.getByRole('button', {
      name: today,
    }); // Select any day button
    fireEvent.click(dayToSelect);

    // Verify the onDaySelect callback was called
    expect(mockOnDaySelect).toHaveBeenCalledTimes(1);
    expect(mockOnDaySelect).toHaveBeenCalledWith(expect.any(Date));
  });

  it('navigates to the previous and next week', () => {
    render(<WeekPicker onDaySelect={mockOnDaySelect} />);

    const previousWeekButton = screen.getByText(/Vorige week/i);
    const nextWeekButton = screen.getByText(/Volgende week/i);

    // Navigate to the previous week
    fireEvent.click(previousWeekButton);
    expect(
      screen.getByText(
        format(subWeeks(
          startOfISOWeek(new Date()), 1), 'MMMM yyyy')
      )
    ).toBeInTheDocument();

    // Navigate to the next week
    fireEvent.click(nextWeekButton);
    expect(
      screen.getByText(format(startOfISOWeek(new Date()), 'MMMM yyyy'))
    ).toBeInTheDocument();
  });
});
