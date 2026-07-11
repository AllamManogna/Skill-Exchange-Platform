package com.skillswap.service;

import com.skillswap.entity.Skill;

import java.util.List;

public interface SkillService {

    Skill addSkill(Skill skill);

    List<Skill> getAllSkills();

    List<Skill> searchSkill(String skillName);

    void deleteSkill(Long id);
}