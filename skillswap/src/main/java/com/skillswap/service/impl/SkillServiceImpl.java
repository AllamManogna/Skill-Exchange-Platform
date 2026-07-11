package com.skillswap.service.impl;

import com.skillswap.entity.Skill;
import com.skillswap.entity.User;
import com.skillswap.repository.SkillRepository;
import com.skillswap.repository.UserRepository;
import com.skillswap.service.SkillService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SkillServiceImpl implements SkillService {

    private final SkillRepository repository;
    private final UserRepository userRepository;

    public SkillServiceImpl(SkillRepository repository,
                            UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }
    @Override
    public Skill addSkill(Skill skill) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        skill.setUser(user);

        return repository.save(skill);
    }

    @Override
    public List<Skill> getAllSkills(){
        return repository.findAll();
    }

    @Override
    public List<Skill> searchSkill(String skillName){
        return repository.findBySkillNameContainingIgnoreCase(skillName);
    }

    @Override
    public void deleteSkill(Long id){
        repository.deleteById(id);
    }
}