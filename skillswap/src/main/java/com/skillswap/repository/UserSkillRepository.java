package com.skillswap.repository;

import com.skillswap.entity.User;
import com.skillswap.entity.UserSkill;
import com.skillswap.entity.SkillType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserSkillRepository extends JpaRepository<UserSkill, Long> {

    List<UserSkill> findByUser(User user);

    List<UserSkill> findByType(SkillType type);

    List<UserSkill> findByUserAndType(User user, SkillType type);
}