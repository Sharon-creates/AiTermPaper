import React, { createContext, useContext, useState, useEffect } from 'react';

const GradeContext = createContext();

export const useGrades = () => useContext(GradeContext);

const gradeValues = {
    'A': 5,
    'B': 4,
    'C': 3,
    'D': 2,
    'E': 1,
    'F': 0,
};

export const GradeProvider = ({ children }) => {
    const [student, setStudent] = useState({
        name: 'John Doe',
        matric: 'ENG/20/0123',
        department: 'Computer Engineering',
        level: '400',
    });

    const [semesters, setSemesters] = useState(() => {
        const saved = localStorage.getItem('gradpredict_semesters');
        return saved ? JSON.parse(saved) : [
            {
                id: '200_1',
                label: '200L Semester 1',
                courses: [
                    { id: 1, code: 'ENG201', title: 'Eng. Maths I', units: 3, grade: 'A' },
                    { id: 2, code: 'CSC201', title: 'Intro to Programming', units: 4, grade: 'A' },
                ]
            }
        ];
    });

    useEffect(() => {
        localStorage.setItem('gradpredict_semesters', JSON.stringify(semesters));
    }, [semesters]);

    const calculateGPA = (courses) => {
        if (!courses || courses.length === 0) return 0;
        const totalUnits = courses.reduce((sum, c) => sum + (Number(c.units) || 0), 0);
        const totalPoints = courses.reduce((sum, c) => sum + ((Number(c.units) || 0) * gradeValues[c.grade]), 0);
        return totalUnits === 0 ? 0 : (totalPoints / totalUnits).toFixed(2);
    };

    const calculateCGPA = () => {
        const allCourses = semesters.flatMap(s => s.courses);
        return calculateGPA(allCourses);
    };

    const calculateTotalCredits = () => {
        return semesters.flatMap(s => s.courses).reduce((sum, c) => sum + (Number(c.units) || 0), 0);
    };

    const updateSemester = (semesterId, newCourses) => {
        setSemesters(prev => prev.map(s =>
            s.id === semesterId ? { ...s, courses: newCourses } : s
        ));
    };

    const addSemester = (id, label) => {
        if (semesters.find(s => s.id === id)) return;
        setSemesters(prev => [...prev, { id, label, courses: [] }]);
    };

    const value = {
        student,
        setStudent,
        semesters,
        updateSemester,
        addSemester,
        calculateGPA,
        calculateCGPA,
        calculateTotalCredits,
        gradeValues
    };

    return (
        <GradeContext.Provider value={value}>
            {children}
        </GradeContext.Provider>
    );
};
