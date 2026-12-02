package com.room6.student_tutor.services;

import com.room6.student_tutor.data.SubjectRepository;
import com.room6.student_tutor.models.Subjects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class SubjectServices {

    @Autowired
    SubjectRepository subjectRepository;

    public Iterable<Subjects> getAllSubjects() {return subjectRepository.findAll();}

    public Optional<Subjects> getSubjectById(int id) { return subjectRepository.findById(id);}
}
