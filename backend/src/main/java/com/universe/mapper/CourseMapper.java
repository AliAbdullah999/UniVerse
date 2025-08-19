package com.universe.mapper;

import com.universe.dto.course.CourseDTO;
import com.universe.model.Course;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface CourseMapper {

    Course updateCourseFromDto(CourseDTO dto, @MappingTarget Course course);

    Course toEntity(CourseDTO dto);
}
